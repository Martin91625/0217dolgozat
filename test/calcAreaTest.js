import { calcArea } from "../src/tools.js"
import assert from 'assert'

describe('calcArea() függvény normál értékekkel', () => {

    it('5-re 43.01193501472417', () => {

        const sideLength = 5
        const expected = 43.01193501472417
        const actual = calcArea(sideLength)
        assert.equal(actual, expected)
    })
    it('10-re 172.0477400588967', () => {

        const sideLength = 10
        const expected = 172.0477400588967
        const actual = calcArea(sideLength)
        assert.equal(actual, expected)
    })
})

describe('calcArea() függvény határértékekkel', () => {

    it('10000000-ra 172047740058896.7', () => {

        const sideLength = 10000000
        const expected = 172047740058896.7
        const actual = calcArea(sideLength)
        assert.equal(actual, expected)
    })

    it('9999999-re 172047705649350.4', () => {

        const sideLength = 9999999
        const expected = 172047705649350.4
        const actual = calcArea(sideLength)
        assert.equal(actual, expected)
    })
})

describe('calcArea() függvény hiba', () => {

    it('10000001-re hiba', () => {

        const sideLength = 10000001
        assert.throws(() => {
            calcArea(sideLength)
        })
    })

    it('0-ra hiba', () => {

        const sideLength = 0
        assert.throws(() => {
            calcArea(sideLength)
        })
    })

    it('-322-re hiba', () => {

        const sideLength = -322
        assert.throws(() => {
            calcArea(sideLength)
        })
    })
})