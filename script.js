function calculateValue() {
    const bottlePrice = 500; //Harga dari 1 botol
    const bottles = document.getElementById ("bottleInput").value; 
    const total = bottles * bottlePrice;

    if (bottles > 0) {
        document.getElementById("resultText").innerText = `${bottles} botol = Rp ${total.toLocaleString("id-ID")}`;
    } else{
        document.getElementById("resultText").innerText="Masukkan Jumlah Botol Dengan Benar!";
    }
    }
    






