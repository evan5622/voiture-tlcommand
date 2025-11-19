radio.onReceivedString(function (receivedString) {
    if (receivedString == "gauche") {
        wuKong.mecanumRun(wuKong.RunList.left, 50)
        basic.showLeds(`
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            `)
    }
    if (receivedString == "droite") {
        wuKong.mecanumRun(wuKong.RunList.right, 50)
        basic.showLeds(`
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            `)
    }
    if (receivedString == "STOP!") {
        wuKong.mecanumRun(wuKong.RunList.stop, 0)
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            # . . . #
            `)
    }
    if (receivedString == "avance") {
        wuKong.mecanumRun(wuKong.RunList.Front, 50)
        basic.showLeds(`
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            `)
    }
    if (receivedString == "recule") {
        wuKong.mecanumRun(wuKong.RunList.rear, 50)
        basic.showLeds(`
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            `)
    }
})
radio.setGroup(1)
basic.clearScreen()
basic.pause(1000)
wuKong.mecanumWheel(
wuKong.ServoList.S1,
wuKong.ServoList.S2,
wuKong.ServoList.S3,
wuKong.ServoList.S4
)
