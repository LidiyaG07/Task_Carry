function sum(...args) {
    return args.reduce((acc, i) => acc + i, 0)
}

function carry(fn) {
    return function newFn(...args) {
        if (args.length > 0) {
            return function (...newArgs) {
                if (newArgs.length == 0) {
                    return fn(...args)
                }
                return newFn(...args, ...newArgs)
            }
        }
        return fn(...args)

    }
}


let currySum = carry(sum)
console.log(currySum(1)(2)(1, 3)());


// 

let str = 'one.two.three.four.five'

function func(str) {
    const arr = str.split('.')
    const obj = {}
    let res = obj

    for (let i = 0; i < arr.length; i++) {
        res[arr[i]] = i === arr.length - 1 ? null : {}
        res = res[arr[i]]
    }
    return obj
}

console.log(func(str)); 