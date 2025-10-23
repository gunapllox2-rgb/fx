input.onButtonPressed(Button.B, function () {
	
})
basic.forever(function () {
    basic.showNumber(60)
    basic.showLeds(`
        . . # . .
        . # . # .
        # . . . #
        . # . # .
        . . # . .
        `)
    basic.showLeds(`
        . # # # .
        # # # # #
        # # # # #
        . # # # .
        . # # # .
        `)
    basic.showLeds(`
        . # # # .
        . # # # .
        . # # # .
        # # # # #
        # # . # #
        `)
})
