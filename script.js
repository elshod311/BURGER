const foods = {
    plainBurger: {
        name: "GAMBURGER",
        price: 10000,
        amout: 0,
        kaloriya: 700,
        get calculatorsum() {
            return this.price * this.amout
        },
        get calcKcal() {
            return this.kaloriya * this.amout
        }
    },
    freshBurger: {
        name: "GAMBURGER FRESH",
        price: 20500,
        amout: 0,
        kaloriya: 900,
        get calculatorsum() {
            return this.price * this.amout
        },
        get calcKcal() {
            return this.kaloriya * this.amout
        }
    },
    freshCombo: {
        name: "FRESH COMBO",
        price: 31900,
        amout: 0,
        kaloriya: 1000,
        get calculatorsum() {
            return this.price * this.amout
        },
        get calcKcal() {
            return this.kaloriya * this.amout
        }
    }
}
let btn = [...document.querySelectorAll(".main__product-btn")]

for (let i = 0; i < btn.length; i++) {
    btn[i].addEventListener("click", function () {
        prepare(this)
    })
}
function prepare(item) {
    let parent = item.closest(".main__product")
    let parentId = parent.getAttribute("id")
    let price = parent.querySelector(".main__product-price span")
    let kcall = parent.querySelector(".main__product-kcall span")
    let sym = item.getAttribute("data-symbol")
    let num = parent.querySelector(".main__product-num")

    let count = foods[parentId].amout
    console.log(count)

    if (sym == "+") {
        count++
    } else if (sym == "-" && 0 < count) {
        count--
    }
    foods[parentId].amout = count
    num.textContent = count

    price.textContent = foods[parentId].calculatorsum
    kcall.textContent = foods[parentId].calcKcal

}

let time = document.querySelector(".header__timer-extra")
let stop
function LVL() {
    time.innerHTML++
    if (time.innerHTML < 80) {
        stop = setTimeout(() => {
            LVL()
        }, 10);
    } else if (time.innerHTML < 90) {
        stop = setTimeout(() => {
            LVL()
        }, 50);
    } else if (time.innerHTML < 95) {
        stop = setTimeout(() => {
            LVL()
        }, 100);
    } else if (time.innerHTML < 100) {
        stop = setTimeout(() => {
            LVL()
        }, 1000);
    }
}
LVL()
let headerdescr = document.querySelector(".header__descr span")
let stop1
function lvl() {
    headerdescr.innerHTML--
    if (headerdescr.innerHTML < 0) {
        stop = setTimeout(() => {
            lvl()
        }, 0);
    } else if (headerdescr.innerHTML > 0) {
        stop = setTimeout(() => {
            lvl()
        }, 20);
    }
}
lvl()

let receipt = document.querySelector(".receipt")
let receiptWindow = document.querySelector(".receipt__window")
let receiptwindowout = document.querySelector(".receipt__window-out")
let addCart = document.querySelector(".addCart")

addCart.addEventListener("click", function () {
    receipt.style.display = "block"
    receipt.style.opacity = 1

    setTimeout(() => {
        receiptWindow.style.top = "20%"
    }, 200);

    let totalprice = 0
    let totalkcal = 0
    let menu
    for (const key in foods) {
        if (foods[key].amout) {
                menu+=`${foods[key].name}:${foods[key].amout}*${foods[key].price}`
                totalprice+=foods[key].calculatorsum
                totalkcal+=foods[key].calcKcal
        }

    }
    receiptwindowout.innerHTML=`${menu} \n jami summa :${totalprice}\n jami caloriya : ${totalkcal}`

})
let receiptwindowbtn =document.querySelector(".receipt__window-btn")

receiptwindowbtn.addEventListener("click",function(){

    receipt.style.opacity = 0
      setTimeout(() => {
        receiptWindow.style.top = "-100%"
        receipt.style.display = "none"
    }, 200);
})