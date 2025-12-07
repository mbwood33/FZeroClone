export class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.angle = -Math.PI / 2; // Face Up
        this.speed = 0;
        this.maxSpeed = 200; // Pixels per second? Adjust for feel
        this.turnSpeed = 2.5;
        this.accel = 100;
        this.friction = 50;
    }

    update(input, dt) {
        if (input.isDown('ArrowUp') || input.isDown('KeyW')) {
            this.speed += this.accel * dt;
        } else if (input.isDown('ArrowDown') || input.isDown('KeyS')) {
            this.speed -= this.accel * dt;
        } else {
            // Friction
            if (this.speed > 0) this.speed -= this.friction * dt;
            if (this.speed < 0) this.speed += this.friction * dt;
            if (Math.abs(this.speed) < 1) this.speed = 0;
        }

        if (input.isDown('ArrowLeft') || input.isDown('KeyA')) {
            this.angle -= this.turnSpeed * dt;
        }
        if (input.isDown('ArrowRight') || input.isDown('KeyD')) {
            this.angle += this.turnSpeed * dt;
        }

        // Move vector
        // Forward is (cos(a), sin(a))
        this.x += Math.cos(this.angle) * this.speed * dt;
        this.y += Math.sin(this.angle) * this.speed * dt;
    }

    draw(ctx, screenX, screenY) {
        // Draw a simple car shape
        ctx.save();
        ctx.translate(screenX, screenY);
        // Car sprite is always facing "Up" relative to the camera in F-Zero (camera rotates)
        // So we don't rotate the context here! The Mode 7 world rotated behind us.

        ctx.fillStyle = "red";
        ctx.beginPath();
        // Simple triangle
        ctx.moveTo(0, -20);
        ctx.lineTo(15, 20);
        ctx.lineTo(-15, 20);
        ctx.fill();

        // Engine flame
        if (Math.abs(this.speed) > 10) {
            ctx.fillStyle = "orange";
            ctx.fillRect(-5, 20, 10, 10 + Math.random() * 5);
        }

        ctx.restore();
    }
}
