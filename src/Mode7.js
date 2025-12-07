export class Mode7 {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    render(ctx, texture, camX, camY, camAngle, camHeight, horizon) {
        if (!texture) return; // Track not loaded yet

        // Performance: Manipulate pixel data directly would be faster, 
        // but let's try a scanline-strip approach first for simplicity and "good enough" speed on modern hardware.
        // Actually, pure JS pixel manipulation is slow without WebGL.
        // A common trick for Canvas 2D Mode 7 is "vertical strips" or "horizontal lines".
        // Horizontal lines (scanlines) are the traditional way.

        // Algorithm:
        // For each scanline y from horizon to bottom:
        //   1. Calculate distance on ground corresponding to this screen y.
        //   2. Calculate scale factor (distance / focal_length).
        //   3. Calculate the texture width covered by this scanline.
        //   4. Draw the corresponding slice of the texture.

        // BUT, efficient affine transforms in Canvas:
        // We can use setTransform to draw the whole image transformed? No, that's flat 2D.
        // We do need per-scanline.
        // To avoid drawing 1px high images (slow), we can assume some degradation or use a coarser step.

        // Let's implement the basic math for "screen pixel -> world coordinate" and draw pixel-by-pixel
        // OR use the `drawImage` slice trick with rotation.

        // Slice trick:
        // For each scanline, we know the "Z" (distance).
        // The scale of the world at that line is proportional to 1/Z.
        // The line in the texture is a horizontal line rotated by -camAngle.
        // This is getting complicated to do fast in Canvas 2D without per-pixel access.

        // Alternative: "Backwards mapping"
        // Iterate over screen pixels, transform to texture UV, sample color.
        // Very slow in JS.

        // BEST COMPROMISE FOR CANVAS 2D:
        // "Affine Texture Mapping" via vertical strips is common for Doom-style walls, 
        // but for Mode 7 floors, horizontal strips are needed.
        // However, Canvas `drawImage` supports affine transforms.
        // If we treat the floor as many thin horizontal strips, we can scale and rotate each strip.

        // Math:
        // distance = (camera_height * scaling_factor) / (y - horizon)
        // horizontal_scale = distance / scaling_factor

        const fov = 300; // Focal length
        const screenW = this.width;

        // Pre-calculate sin/cos
        const cos = Math.cos(camAngle);
        const sin = Math.sin(camAngle);

        // We can skip every other line for performance/retro feel
        const step = 2;

        for (let y = horizon + 1; y < this.height; y += step) {
            // Distance from camera to the ground point corresponding to this scanline
            // D = H / tan(pixel_angle) approx H * F / (y - horizon)
            const distance = (camHeight * fov) / (y - horizon);

            // The horizontal scale (how much world X is 1 screen pixel)
            // At this distance, the world width visible on screen is:
            // world_width = screen_width * distance / fov
            const horizontalScale = distance / fov;

            // We want to transform the texture such that:
            // 1. It is scaled by (1 / horizontalScale) ? No.
            // Screen Y corresponds to Distance.
            // Screen X corresponds to World X (relative to camera center).

            // Let's try the transformed-strip approach.
            // We take a full-width strip of the TEXTURE? No, we don't know what part of texture is visible easily.
            // Wait, we can cheat. 
            // We can draw a Horizontal Line from (0, y) to (Width, y).
            // In world space, this line corresponds to a segment perpendicular to camera view.
            // Center of line is (camX + cos*distance, camY + sin*distance).
            // Left of line is Center + LeftVector * (width/2 * horizontalScale).
            // Right is Center + RightVector ...

            // This is actually just drawing a rotated image slice?
            // No, because the sampling rate changes.

            // OK, simpler approach for reliable fps:
            // ImageData manipulation. It is fast enough on modern machines for 512x224.
            // Let's grab the texture raw data once (in Track) and blit pixels.
        }

        // Since I cannot implement a full performant software renderer in one go without potential lag,
        // I will use a simple placeholder line rendering for the "Grid" to verify math, then upgrade to texture.

        // Temporary Grid Renderer to prove perspective
        ctx.strokeStyle = "#444";
        ctx.lineWidth = 1;
        ctx.beginPath();

        // Draw vertical lines (world X/Y grid)
        // This is hard to do with just lines.

        // Let's try the ImageData approach. It gives the best "Mode 7" look.
        // I'll need the track texture data.
        if (texture instanceof ImageData) {
            this.renderSoftwareMode7(ctx, texture, camX, camY, camAngle, camHeight, horizon, fov);
        } else {
            // Fallback if texture is just an Image element (we need to get ImageData in Track.js)
        }
    }

    renderSoftwareMode7(ctx, textureData, camX, camY, camAngle, camHeight, horizon, fov) {
        const screenW = this.width;
        const screenH = this.height;
        const pixels = ctx.getImageData(0, 0, screenW, screenH);
        const data = pixels.data;

        const texData = textureData.data;
        const texW = textureData.width;
        const texH = textureData.height;

        const cos = Math.cos(camAngle);
        const sin = Math.sin(camAngle);

        // Optimization: Pre-calculate scaling

        for (let y = horizon; y < screenH; y++) {
            // World distance for this scanline
            // avoid div by zero
            if (y === horizon) continue;

            const distance = (camHeight * fov) / (y - horizon);
            const horizontalScale = distance / fov; // World units per screen pixel

            // Center of the scanline in world space
            // The camera is at (camX, camY) looking towards camAngle.
            // The point directly forward at 'distance' is:
            const cx = camX - sin * distance; // -sin because standard rotation (0 is right, 90 is down?) Let's assume standard math: 0=East, 90=South. 
            // Actually, if we drive "Up" (North), and angle is -PI/2.
            // Let's stick to standard trig: X=cos, Y=sin.
            // If car faces Angle, "Forward" is (cos, sin).
            const cy = camY + cos * distance; // We'll adjust based on behavior
            // WAIT: standard screen coordinates: X right, Y down.
            // World map: X right, Y down.
            // Angle 0: Facing Right. 
            // Forward vector: (cos(a), sin(a))

            const dx = Math.cos(camAngle) * distance;
            const dy = Math.sin(camAngle) * distance;

            const worldCenterX = camX + dx;
            const worldCenterY = camY + dy;

            // The scanline on screen goes from x=0 to x=width.
            // Corresponding world line is perpendicular to camera vector.
            // Perpendicular vector: (-sin, cos)?
            // Left side of screen (x=0) is (screenW/2) pixels to the left.
            // World offset = (x - screenW/2) * horizontalScale

            // Let's iterate pixels x
            // Optimization: calculate start and step
            const startX = worldCenterX - (Math.sin(camAngle) * (-screenW / 2) * horizontalScale); // Wait, vector math
            // Right vector is (sin(a), -cos(a)) ? No. 
            // Forward=(c, s). Right=( -s, c ). (Result of rotating +90 deg).

            const vecRightX = -Math.sin(camAngle);
            const vecRightY = Math.cos(camAngle);

            // WorldPos(x) = WorldCenter + RightVector * ((x - w/2) * Scale)
            //             = (Center - Right * w/2 * Scale) + Right * x * Scale

            let wx = worldCenterX - vecRightX * (screenW / 2) * horizontalScale;
            let wy = worldCenterY - vecRightY * (screenW / 2) * horizontalScale;

            const stepX = vecRightX * horizontalScale;
            const stepY = vecRightY * horizontalScale;

            const rowOffset = y * screenW * 4;

            for (let x = 0; x < screenW; x++) {
                // Sample texture at (wx, wy)
                // Wrap coordinates
                const tx = Math.floor(wx) & (texW - 1); // Power of 2 texture needed for simple AND
                const ty = Math.floor(wy) & (texH - 1);

                const texIdx = (ty * texW + tx) * 4;

                // Write pixel
                // We only care about opaque ground for now
                const r = texData[texIdx];
                const g = texData[texIdx + 1];
                const b = texData[texIdx + 2];

                const idx = rowOffset + x * 4;
                data[idx] = r;
                data[idx + 1] = g;
                data[idx + 2] = b;
                data[idx + 3] = 255;

                wx += stepX;
                wy += stepY;
            }
        }

        ctx.putImageData(pixels, 0, 0);
    }
}
