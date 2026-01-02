
            // qiymatlar
let karta = 25000, parol = 22;
let bankomat = +prompt( `\nBankomatimizga hush kelibsiz  
parol kiriting: `)


            // funksiyalar start

function pulYechish() {
            let kiritilga_summ = +prompt('summani kiriting: ')  // + raqam qiymat kirishini ta'minlaydi
            if (kiritilga_summ <= karta) {    // kiritilgan sum kartadagidan kichik bo'lsa ishlaydi
                karta -= kiritilga_summ;
                alert(`\n__________________ \n\n${kiritilga_summ} so'm yechildi   \n${karta} so'm qoldi \n__________________
                    `)
            }    
            else{
                alert(`balans yetardi emas`)
            }  
}

function hisobToldirish(){
            let kiritilga_summ = +prompt('summani kiriting ')
            karta += kiritilga_summ 
            alert(`${karta} so'm bo'ldi `)
}

function balansKorish(){
            alert(karta) 
}

function chiqish(){
            alert("\nBankomatimizdan chiqasizmi ?")
}

function menuKorsat(){
        let menu = prompt(` 
        1 - Pul yechish
        2 - Hisobni to'ldirish
        3 - Balansni ko'rish 
        ! - Chiqish `)
        if (menu == 1){
            pulYechish();
            menuKorsat();
        }
        else if (menu == 2){
            hisobToldirish();
            menuKorsat();
        }
        else if (menu == 3){
            balansKorish();
            menuKorsat();
        }
        else if (menu == `!`){
            chiqish();
        }
        else{
            alert( " noto'g'ri buyrug' " )
        }
}
            // funksiyalar end



            // dasturni to'liq ishlatish

if (bankomat === parol) {
    menuKorsat();
}

else{
    alert("noto'g'ri parol")
}

