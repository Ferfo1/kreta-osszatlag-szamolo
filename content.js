
const display = document.getElementsByClassName("k-footer-template");

if(document.URL.includes("TanuloErtekeles/Osztalyzatok")){
    
    const checktable = setInterval(() => {
        let rows = document.querySelectorAll("tbody tr");
        if(rows.length != 0) {
            clearInterval(checktable);
            write(rows);
        }
    }, 50);
}

function write(rows) {
    let sum = 0, db = 0;
    for (let i = 0; i < rows.length; i++) {
        const atlagCell = rows[i].querySelector("td.atlag.kozepre");
        if(atlagCell) {
            const text = atlagCell.textContent.trim();
            if(text != "" && !text.includes("%")) {
                const szam = Number(text.replace(",","."));
                if(!isNaN(szam)) {
                    sum += szam;
                    db++;
                }
            }
        }
    }
    const atlag = (sum / db).toFixed(2);
    display.item(0).children[display.item(0).childElementCount - 3].textContent = atlag;
    
    console.log(`Átlag kiszámolva: ${atlag} (${db} tárgyból)`);
}
