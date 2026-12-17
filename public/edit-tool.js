document.addEventListener('DOMContentLoaded', () => {
    function trackEditToolEvent(name, params) {
        try { if (typeof window.gtag !== 'function') return; if (name === 'tool_file_selected') trackEditToolEvent.processed = false; if (name === 'tool_process_complete') { if (trackEditToolEvent.processed) return; trackEditToolEvent.processed = true; } if (name === 'tool_file_download') trackEditToolEvent.processed = false; window.gtag('event', name, params); }
        catch (e) {}
    }
    const copy = window.EDIT_COPY || {};
    const fileInput = document.getElementById('editFileInput');
    const dropZone = document.getElementById('editDropZone');
    const previewCanvas = document.getElementById('editPreviewCanvas');
    const previewPlaceholder = document.getElementById('editPreviewPlaceholder');
    const message = document.getElementById('editMessage');
    const originalSize = document.getElementById('originalSize');
    const outputSize = document.getElementById('outputSize');
    const outputFormat = document.getElementById('outputFormat');
    const targetFileSize = document.getElementById('targetFileSize');
    const targetFileSizeUnit = document.getElementById('targetFileSizeUnit');
    const targetFileSizeField = document.getElementById('targetFileSizeField');
    const downloadButton = document.getElementById('downloadEditButton');
    const downloadLabel = document.getElementById('downloadLabel');
    const resetButton = document.getElementById('resetEditButton');
    const compareButton = document.getElementById('compareEditButton');
    const ranges = {
        brightness: document.getElementById('brightnessSlider'),
        contrast: document.getElementById('contrastSlider'),
        exposure: document.getElementById('exposureSlider'),
        gamma: document.getElementById('gammaSlider'),
        saturation: document.getElementById('saturationSlider'),
        temperature: document.getElementById('temperatureSlider'),
        tint: document.getElementById('tintSlider')
    };

    let originalImage = null;
    let originalUrl = null;
    let originalFilename = '';
    let imageWidth = 0;
    let imageHeight = 0;
    let originalPreviewCanvas = null;
    let rotation = 0;
    let flipHorizontal = false;
    let flipVertical = false;
    let renderFrame = 0;
    let renderVersion = 0;

    const defaults = { brightness: 0, contrast: 0, exposure: 0, gamma: 1, saturation: 0, temperature: 0, tint: 0 };
    const clamp = value => Math.max(0, Math.min(255, value));
    const nearDefault = value => Math.abs(value) < 0.000001;

    function readState() {
        return {
            brightness: Number(ranges.brightness.value),
            contrast: Number(ranges.contrast.value),
            exposure: Number(ranges.exposure.value),
            gamma: Number(ranges.gamma.value),
            saturation: Number(ranges.saturation.value),
            temperature: Number(ranges.temperature.value),
            tint: Number(ranges.tint.value)
        };
    }

    function isIdentity(state) {
        return rotation === 0 && !flipHorizontal && !flipVertical &&
            nearDefault(state.brightness) && nearDefault(state.contrast) &&
            nearDefault(state.exposure) && Math.abs(state.gamma - 1) < 0.000001 &&
            nearDefault(state.saturation) && nearDefault(state.temperature) && nearDefault(state.tint);
    }

    function updateRangeValues() {
        for (const [key, input] of Object.entries(ranges)) {
            const value = Number(input.value);
            const output = document.getElementById(`${key}Value`);
            if (output) {
                if (key === 'exposure') output.textContent = `${value > 0 ? '+' : ''}${value.toFixed(1)} EV`;
                else if (key === 'gamma') output.textContent = value.toFixed(2);
                else output.textContent = `${value > 0 ? '+' : ''}${value}`;
            }
        }
    }

    function makeLuts(state) {
        const red = new Uint8ClampedArray(256);
        const green = new Uint8ClampedArray(256);
        const blue = new Uint8ClampedArray(256);
        const contrastScale = 1 + state.contrast / 100;
        const exposureScale = Math.pow(2, state.exposure);
        const gammaPower = 1 / state.gamma;
        const warmCool = state.temperature * 0.4;
        const greenShift = state.tint * 0.3;
        for (let value = 0; value < 256; value++) {
            let adjusted = value + state.brightness;
            adjusted = (adjusted - 127.5) * contrastScale + 127.5;
            adjusted = clamp(adjusted * exposureScale);
            adjusted = 255 * Math.pow(adjusted / 255, gammaPower);
            red[value] = clamp(adjusted + warmCool);
            green[value] = clamp(adjusted + greenShift);
            blue[value] = clamp(adjusted - warmCool);
        }
        return { red, green, blue };
    }

    function applyColorPass(canvas, state) {
        if (isIdentity(state)) return;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        let pixels = context.getImageData(0, 0, canvas.width, canvas.height);
        const data = pixels.data;
        const luts = makeLuts(state);
        const saturationScale = 1 + state.saturation / 100;
        for (let index = 0; index < data.length; index += 4) {
            const red = luts.red[data[index]];
            const green = luts.green[data[index + 1]];
            const blue = luts.blue[data[index + 2]];
            const luma = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
            data[index] = clamp(luma + (red - luma) * saturationScale);
            data[index + 1] = clamp(luma + (green - luma) * saturationScale);
            data[index + 2] = clamp(luma + (blue - luma) * saturationScale);
        }
        context.putImageData(pixels, 0, 0);
        pixels = null;
    }

    function outputDimensions(width, height, angle) {
        return angle === 90 || angle === 270 ? { width: height, height: width } : { width, height };
    }

    function drawGeometry(canvas, source, width, height, angle, flipH, flipV, whiteBackground) {
        const size = outputDimensions(width, height, angle);
        canvas.width = size.width;
        canvas.height = size.height;
        const context = canvas.getContext('2d', { willReadFrequently: true });
        context.clearRect(0, 0, size.width, size.height);
        if (whiteBackground) {
            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, size.width, size.height);
        }
        context.save();
        if (flipH) {
            context.translate(size.width, 0);
            context.scale(-1, 1);
        }
        if (flipV) {
            context.translate(0, size.height);
            context.scale(1, -1);
        }
        if (angle === 90) {
            context.translate(size.width, 0);
            context.rotate(Math.PI / 2);
        } else if (angle === 180) {
            context.translate(size.width, size.height);
            context.rotate(Math.PI);
        } else if (angle === 270) {
            context.translate(0, size.height);
            context.rotate(-Math.PI / 2);
        }
        context.drawImage(source, 0, 0, width, height);
        context.restore();
        return size;
    }

    function drawEdited(canvas, source, width, height, state) {
        drawGeometry(canvas, source, width, height, rotation, flipHorizontal, flipVertical, false);
        applyColorPass(canvas, state);
    }

    function renderPreview() {
        if (!originalImage || !originalPreviewCanvas) return;
        const state = readState();
        drawEdited(previewCanvas, originalPreviewCanvas, originalPreviewCanvas.width, originalPreviewCanvas.height, state);
        previewCanvas.hidden = false;
        previewPlaceholder.hidden = true;
        previewCanvas.dataset.renderVersion = String(++renderVersion);
    }

    function queuePreview() {
        updateRangeValues();
        if (!originalImage) return;
        if (renderFrame) cancelAnimationFrame(renderFrame);
        const version = ++renderVersion;
        renderFrame = requestAnimationFrame(() => {
            renderFrame = 0;
            if (version !== renderVersion) return;
            renderPreview();
        });
    }

    function formatOutputSize(width, height, bytes) {
        const size = bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
        return copy.outputSize.replace('{width}', width).replace('{height}', height).replace('{size}', size);
    }

    function loadImage(file) {
        if (!file || !file.type || !file.type.startsWith('image/')) {
            message.textContent = copy.imageError;
            return;
        }
        const nextUrl = URL.createObjectURL(file);
        const image = new Image();
        image.onload = () => {
            trackEditToolEvent('tool_file_selected', { tool: 'edit', file_type: 'image', file_count: 1, language: document.documentElement.lang || location.pathname.split('/')[1] || 'en' });
            if (originalUrl) URL.revokeObjectURL(originalUrl);
            originalUrl = nextUrl;
            originalImage = image;
            originalFilename = file.name || 'image';
            imageWidth = image.naturalWidth;
            imageHeight = image.naturalHeight;
            const previewScale = Math.min(1, 1000 / Math.max(imageWidth, imageHeight));
            originalPreviewCanvas = document.createElement('canvas');
            originalPreviewCanvas.width = Math.max(1, Math.round(imageWidth * previewScale));
            originalPreviewCanvas.height = Math.max(1, Math.round(imageHeight * previewScale));
            originalPreviewCanvas.getContext('2d').drawImage(image, 0, 0, originalPreviewCanvas.width, originalPreviewCanvas.height);
            originalSize.textContent = copy.originalSize.replace('{width}', imageWidth).replace('{height}', imageHeight);
            outputSize.textContent = '';
            message.textContent = '';
            downloadButton.disabled = false;
            previewPlaceholder.hidden = true;
            previewCanvas.hidden = false;
            renderPreview();
        };
        image.onerror = () => {
            URL.revokeObjectURL(nextUrl);
            message.textContent = copy.imageError;
        };
        image.src = nextUrl;
    }

    function getTargetBytes() {
        if (!targetFileSize || targetFileSize.disabled) return null;
        const value = parseFloat(targetFileSize.value);
        if (isNaN(value) || value <= 0) return null;
        const multiplier = targetFileSizeUnit.value === 'MB' ? 1024 * 1024 : 1024;
        return Math.round(value * multiplier);
    }

    async function adjustCanvasToTarget(canvas, mimeType, targetBytes, initialQuality = 0.92) {
        if (!targetBytes || targetBytes <= 0) return null;
        const isLossy = mimeType === 'image/jpeg' || mimeType === 'image/webp';
        let bestBlob = null;
        let bestDiff = Infinity;
        if (isLossy) {
            let low = 0.001;
            let high = 0.98;
            for (let index = 0; index < 7; index++) {
                const middle = (low + high) / 2;
                const blob = await new Promise(resolve => canvas.toBlob(resolve, mimeType, middle));
                if (!blob) break;
                const difference = Math.abs(blob.size - targetBytes);
                if (difference < bestDiff) { bestDiff = difference; bestBlob = blob; }
                if (blob.size > targetBytes) high = middle;
                else low = middle;
            }
            if (bestBlob && bestBlob.size > targetBytes * 1.15) {
                let scale = Math.min(0.9, Math.sqrt(targetBytes / bestBlob.size));
                for (let step = 0; step < 4; step++) {
                    if (scale < 0.1) break;
                    const width = Math.max(10, Math.round(canvas.width * scale));
                    const height = Math.max(10, Math.round(canvas.height * scale));
                    const smaller = document.createElement('canvas');
                    smaller.width = width;
                    smaller.height = height;
                    smaller.getContext('2d').drawImage(canvas, 0, 0, width, height);
                    let lowQuality = 0.001;
                    let highQuality = 0.95;
                    for (let run = 0; run < 5; run++) {
                        const quality = (lowQuality + highQuality) / 2;
                        const blob = await new Promise(resolve => smaller.toBlob(resolve, mimeType, quality));
                        if (!blob) break;
                        const difference = Math.abs(blob.size - targetBytes);
                        if (difference < bestDiff) { bestDiff = difference; bestBlob = blob; }
                        if (blob.size > targetBytes) highQuality = quality;
                        else lowQuality = quality;
                    }
                    smaller.width = 0;
                    smaller.height = 0;
                    if (bestBlob && bestBlob.size <= targetBytes * 1.05) break;
                    scale *= 0.85;
                }
            }
            if (bestBlob && bestBlob.size > targetBytes) {
                const smallest = await new Promise(resolve => canvas.toBlob(resolve, mimeType, 0.001));
                if (smallest && smallest.size <= targetBytes) bestBlob = smallest;
            }
        }
        return bestBlob;
    }

    function blobFromCanvas(canvas, mimeType, quality) {
        return new Promise((resolve, reject) => {
            canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error(copy.exportError)), mimeType, quality);
        });
    }

    async function downloadImage() {
        if (!originalImage || downloadButton.disabled) return;
        const state = readState();
        const format = outputFormat.value;
        const mimeType = format === 'jpg' ? 'image/jpeg' : `image/${format}`;
        const label = downloadLabel.textContent;
        downloadButton.disabled = true;
        downloadLabel.textContent = copy.busy;
        let canvas = document.createElement('canvas');
        try {
            const white = format === 'jpg';
            const size = drawGeometry(canvas, originalImage, imageWidth, imageHeight, rotation, flipHorizontal, flipVertical, white);
            applyColorPass(canvas, state);
            const targetBytes = format === 'png' ? null : getTargetBytes();
            let blob = targetBytes ? await adjustCanvasToTarget(canvas, mimeType, targetBytes, 0.92) : null;
            if (!blob) blob = await blobFromCanvas(canvas, mimeType, format === 'jpg' || format === 'webp' ? 0.92 : undefined);
            if (blob.type !== mimeType) throw new Error(copy.formatError);
            const baseName = originalFilename.replace(/\.[^.]*$/, '') || 'image';
            const extension = format === 'jpg' ? 'jpg' : format;
            const filename = `${baseName}-edited.${extension}`;
            const url = URL.createObjectURL(blob);
            const anchor = document.createElement('a');
            anchor.href = url;
            anchor.download = filename;
            document.body.appendChild(anchor);
            anchor.click();
            trackEditToolEvent('tool_process_complete', { tool: 'edit', file_type: 'image', output_format: extension, language: document.documentElement.lang || location.pathname.split('/')[1] || 'en' });
            trackEditToolEvent('tool_file_download', { tool: 'edit', file_type: 'image', output_format: extension, language: document.documentElement.lang || location.pathname.split('/')[1] || 'en' });
            anchor.remove();
            setTimeout(() => URL.revokeObjectURL(url), 60000);
            outputSize.textContent = formatOutputSize(size.width, size.height, blob.size);
            message.textContent = '';
        } catch (error) {
            message.textContent = error && error.message ? error.message : copy.exportError;
        } finally {
            canvas.width = 0;
            canvas.height = 0;
            canvas = null;
            downloadLabel.textContent = label;
            downloadButton.disabled = false;
        }
    }

    function restoreDefaults() {
        rotation = 0;
        flipHorizontal = false;
        flipVertical = false;
        for (const [key, value] of Object.entries(defaults)) ranges[key].value = String(value);
        document.getElementById('flipHorizontalButton').setAttribute('aria-pressed', 'false');
        document.getElementById('flipVerticalButton').setAttribute('aria-pressed', 'false');
        document.getElementById('flipHorizontalButton').classList.remove('is-active');
        document.getElementById('flipVerticalButton').classList.remove('is-active');
        outputFormat.value = 'jpg';
        targetFileSize.value = '';
        targetFileSizeUnit.value = 'KB';
        updateTargetControl();
        updateRangeValues();
        outputSize.textContent = '';
        message.textContent = '';
        if (originalImage) renderPreview();
    }

    function updateTargetControl() {
        const enabled = outputFormat.value === 'jpg' || outputFormat.value === 'webp';
        targetFileSize.disabled = !enabled;
        targetFileSizeUnit.disabled = !enabled;
        targetFileSizeField.classList.toggle('is-disabled', !enabled);
    }

    fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files[0]) loadImage(fileInput.files[0]);
        fileInput.value = '';
    });
    dropZone.addEventListener('dragover', event => { event.preventDefault(); dropZone.classList.add('is-dragging'); });
    dropZone.addEventListener('dragleave', event => {
        if (!dropZone.contains(event.relatedTarget)) dropZone.classList.remove('is-dragging');
    });
    dropZone.addEventListener('drop', event => {
        event.preventDefault();
        dropZone.classList.remove('is-dragging');
        if (event.dataTransfer && event.dataTransfer.files[0]) loadImage(event.dataTransfer.files[0]);
    });
    document.getElementById('selectEditImageButton').addEventListener('click', () => fileInput.click());
    for (const input of Object.values(ranges)) input.addEventListener('input', queuePreview);
    document.getElementById('rotateLeftButton').addEventListener('click', () => { rotation = (rotation + 270) % 360; queuePreview(); });
    document.getElementById('rotateRightButton').addEventListener('click', () => { rotation = (rotation + 90) % 360; queuePreview(); });
    document.getElementById('rotate180Button').addEventListener('click', () => { rotation = (rotation + 180) % 360; queuePreview(); });
    for (const [id, key] of [['flipHorizontalButton', 'horizontal'], ['flipVerticalButton', 'vertical']]) {
        document.getElementById(id).addEventListener('click', event => {
            if (key === 'horizontal') flipHorizontal = !flipHorizontal;
            else flipVertical = !flipVertical;
            event.currentTarget.setAttribute('aria-pressed', String(key === 'horizontal' ? flipHorizontal : flipVertical));
            event.currentTarget.classList.toggle('is-active', key === 'horizontal' ? flipHorizontal : flipVertical);
            queuePreview();
        });
    }
    outputFormat.addEventListener('change', updateTargetControl);
    downloadButton.addEventListener('click', downloadImage);
    resetButton.addEventListener('click', restoreDefaults);
    compareButton.addEventListener('pointerdown', event => {
        if (!originalImage) return;
        event.preventDefault();
        drawGeometry(previewCanvas, originalPreviewCanvas, originalPreviewCanvas.width, originalPreviewCanvas.height, 0, false, false, false);
        previewCanvas.dataset.renderVersion = String(++renderVersion);
        compareButton.setAttribute('aria-pressed', 'true');
    });
    const releaseCompare = () => {
        if (compareButton.getAttribute('aria-pressed') !== 'true') return;
        compareButton.setAttribute('aria-pressed', 'false');
        if (originalImage) renderPreview();
    };
    compareButton.addEventListener('pointerup', releaseCompare);
    compareButton.addEventListener('pointercancel', releaseCompare);
    compareButton.addEventListener('pointerleave', releaseCompare);
    updateRangeValues();
    updateTargetControl();
});
