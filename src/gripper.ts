namespace gripper {
    function servoPin(n: number): AnalogPin {
        if (n == 0) return AnalogPin.P0
        if (n == 2) return AnalogPin.P2
        if (n == 8) return AnalogPin.P8
        if (n == 12) return AnalogPin.P12
        if (n == 13) return AnalogPin.P13
        if (n == 14) return AnalogPin.P14
        if (n == 15) return AnalogPin.P15
        if (n == 16) return AnalogPin.P16
        return AnalogPin.P1
    }

    // Set the gripper servo to an angle, on micro:bit pin P1 unless another is given.
    export function set(deg: number, pin: number): void {
        pins.servoWritePin(servoPin(pin), Math.max(0, Math.min(180, deg)))
    }

    export function register(): void {
        diffDrive.onRun("grip", function (arg: number) {
            const deg = diffDrive.runArgOr(0, 90, -1)
            const pin = diffDrive.runArgOr(1, 1, -1)
            set(deg, pin)
            diffDrive.emitLine("grip " + deg + " P" + pin)
        })
        diffDrive.runSignature("grip", "(deg:number=90, pin:number=1)")
    }
}
