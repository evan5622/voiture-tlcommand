radio.onReceivedString(function (maCommande) {
    if (maCommande == "gauche") {
        wuKong.mecanumRun(wuKong.RunList.LeftFront, 50)
        basic.showLeds(`
            # # # # .
            # # . . .
            # . # . .
            # . . # .
            . . . . #
            `)
    }
    if (maCommande == "droite") {
        wuKong.mecanumRun(wuKong.RunList.RightFront, 50)
        basic.showLeds(`
            . # # # #
            . . . # #
            . . # . #
            . # . . #
            # . . . .
            `)
    }
    if (maCommande == "STOP!") {
        wuKong.mecanumRun(wuKong.RunList.stop, 0)
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            . # . # .
            # . . . #
            `)
    }
    if (maCommande == "avance") {
        wuKong.mecanumRun(wuKong.RunList.Front, 50)
        basic.showLeds(`
            . . # . .
            . # # # .
            # . # . #
            . . # . .
            . . # . .
            `)
    }
    if ((0 as any) == ("recule" as any)) {
        wuKong.mecanumRun(wuKong.RunList.rear, 50)
        basic.showLeds(`
            . . # . .
            . . # . .
            # . # . #
            . # # # .
            . . # . .
            `)
    }
    if (maCommande == "drift gauche") {
        wuKong.mecanumRun(wuKong.RunList.left, 50)
        basic.showLeds(`
            . . # . .
            . # . . .
            # # # # #
            . # . . .
            . . # . .
            `)
    }
    if (maCommande == "drift droite") {
        wuKong.mecanumRun(wuKong.RunList.right, 50)
        basic.showLeds(`
            . . # . .
            . . . # .
            # # # # #
            . . . # .
            . . # . .
            `)
    }
})
radio.setGroup(1)
wuKong.mecanumWheel(
wuKong.ServoList.S1,
wuKong.ServoList.S2,
wuKong.ServoList.S3,
wuKong.ServoList.S4
)
basic.forever(function () {
    basic.clearScreen()
    basic.pause(1000)
})
