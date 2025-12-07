export class Track {
    constructor() {
        this.width = 1024;
        this.height = 1024;
        this.canvas = document.createElement('canvas');
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.ctx = this.canvas.getContext('2d');

        this.generateTrack();

        // Prepare ImageData for the software renderer
        this.texture = this.ctx.getImageData(0, 0, this.width, this.height);
    }

    generateTrack() {
        const ctx = this.ctx;

        // Background (Grass/Darkness)
        ctx.fillStyle = '#133'; // Dark slate
        ctx.fillRect(0, 0, this.width, this.height);

        // Checkered pattern for better sense of speed
        ctx.fillStyle = '#144';
        for (let i = 0; i < this.width; i += 64) {
            for (let j = 0; j < this.height; j += 64) {
                if (((i / 64) + (j / 64)) % 2 === 0) ctx.fillRect(i, j, 64, 64);
            }
        }

        // Draw a Track loop (Gray road)
        ctx.strokeStyle = '#777';
        ctx.lineWidth = 150;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(200, 200);
        ctx.lineTo(800, 200);
        ctx.lineTo(800, 800);
        ctx.lineTo(200, 800);
        ctx.closePath();
        ctx.stroke();

        // Sidelines
        ctx.strokeStyle = '#f00'; // Red borders
        ctx.lineWidth = 160;
        ctx.stroke();

        // Redraw inner road to overlap borders
        ctx.strokeStyle = '#999';
        ctx.lineWidth = 140;
        ctx.stroke();

        // Start line
        ctx.fillStyle = '#fff';
        ctx.fillRect(500, 130, 20, 140);
    }
}
