document.write("<table border=1> <tr>")

let letras = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9" , "A", "B", "C", "D", "E", "F"];
for (let c = 0; c <= 15; c++) {
    for (let d = 0; d <= 15; d++) {
        for (let u = 0; u <= 15; u++) {
            document.write("<td bgcolor='#"+letras[c]+""+letras[d]+""+letras[u]+"'>"+letras[c]+""+letras[d]+""+letras[u]+ "</td>")
        }
        document.write("</tr> <tr>")
    }
    document.write("</table><br><table border=1>")
}