function futureDateValue() {
    const date = new Date()
    date.setDate(date.getDate() + 15)

    return date.getFullYear() + "-" +
        String(date.getMonth() + 1).padStart(2, '0') + "-" +
        String(date.getDate()).padStart(2, '0') + "T10:00";
}

console.log(futureDateValue())

module.exports = { futureDateValue }