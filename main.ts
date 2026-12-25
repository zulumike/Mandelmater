let retning = 0
let fase = 0
function setSpoler(p13: number, p14: number, p15: number, p16: number) {
    pins.digitalWritePin(DigitalPin.P13, p13)
    pins.digitalWritePin(DigitalPin.P14, p14)
    pins.digitalWritePin(DigitalPin.P15, p15)
    pins.digitalWritePin(DigitalPin.P16, p16)
}

function runMotor(dir: number) {
    fase = (fase + dir + 4) % 4
    if (fase == 0) {
        setSpoler(1, 1, 0, 0)
    } else if (fase == 1) {
        setSpoler(0, 1, 1, 0)
    } else if (fase == 2) {
        setSpoler(0, 0, 1, 1)
    } else {
        setSpoler(1, 0, 0, 1)
    }
    control.waitMicros(Math.map(pins.analogReadPin(AnalogPin.P0), 0, 1023, 10000, 1500))
}

function ventPaSlipp() {
    while (input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B)) {
        basic.pause(10)
    }
}

function showSpeed() {
    led.plotBarGraph(
        pins.analogReadPin(AnalogPin.P0),
        1023,
        false
    )
}

basic.forever(function () {
    showSpeed()
    if (input.buttonIsPressed(Button.A)) {
        retning = 1
    } else if (input.buttonIsPressed(Button.B)) {
        retning = -1
    } else {
        retning = 0
    }
    if (retning != 0) {
        ventPaSlipp()
        while (!(input.buttonIsPressed(Button.A) || input.buttonIsPressed(Button.B))) {
            showSpeed()
            for (let i = 0; i < 4; i++) {
                runMotor(retning)
            }
        }
        setSpoler(0, 0, 0, 0)
        ventPaSlipp()
    }
})
