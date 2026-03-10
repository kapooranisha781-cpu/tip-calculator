function calculateTip() {
    const bill = parseFloat(document.getElementById("bill").value);
    const tipPercent = parseFloat(document.getElementById("tip").value);
    const person = parseFloat(document.getElementById("person").value);

    if (isNaN(bill) || isNaN(tipPercent) || isNaN(person) || person <= 0) {
        alert("Please enter a valid number");
        return;
    }

    const totalTip = (bill * tipPercent) / 100;
    const tipPerPerson = totalTip / person;
    const totalPerPerson = (bill + totalTip) / person;
    
    document.getElementById("tipPerPerson").innerText = tipPerPerson.toFixed(2);
    document.getElementById("totalPerPerson").innerText = totalPerPerson.toFixed(2);
}






 




