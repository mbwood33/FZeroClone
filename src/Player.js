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

        this.sprite = new Image();
        this.sprite.src = 'assets/sprites/cars/car.png';
        this.spriteLoaded = false;
        this.sprite.onload = () => { this.spriteLoaded = true; };

        // Sprite details
        // The atlas has 5 frames: HardLeft, Left, Center, Right, HardRight.
        // User specified sprites are 48x48.
        this.frameCount = 5;
    }

    update(input, dt) {
        // Track turn state for animation
        // 0: Hard Left, 1: Soft Left, 2: Straight, 3: Soft Right, 4: Hard Right
        this.turnState = 2; // Default straight

        if (input.isDown('ArrowLeft') || input.isDown('KeyA')) {
            if (input.isDown('Shift') || input.isDown('KeyZ')) { // Drift/Sharp turn placeholder logic
                this.turnState = 0; // Hard Left
            } else {
                this.turnState = 1; // Soft Left
            }
        } else if (input.isDown('ArrowRight') || input.isDown('KeyD')) {
            if (input.isDown('Shift') || input.isDown('KeyC')) {
                this.turnState = 4; // Hard Right
            } else {
                this.turnState = 3; // Soft Right
            }
        }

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
        this.x += Math.cos(this.angle) * this.speed * dt;
        this.y += Math.sin(this.angle) * this.speed * dt;
    }

    draw(ctx, screenX, screenY) {
        if (!this.spriteLoaded) {
            // Fallback
            ctx.fillStyle = "blue";
            ctx.fillRect(screenX - 10, screenY - 10, 20, 20);
            return;
        }

        // Assume the sprite sheet is horizontal
        const frameWidth = this.sprite.width / this.frameCount;
        const frameHeight = this.sprite.height;

        // Draw centered
        ctx.drawImage(
            this.sprite,
            this.turnState * frameWidth, 0, frameWidth, frameHeight,
            screenX - frameWidth / 2, screenY - frameHeight / 2,
            frameWidth, frameHeight
        );
    }
}
