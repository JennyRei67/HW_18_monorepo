const liElem = document.querySelectorAll('li')
const ulElem = document.querySelector('.repl')

if(liElem.length > 0){
    const newLiElem = liElem[liElem.length - 1]
    newLiElem.remove()

    const newElem = document.createElement('li')
    newElem.textContent = 'new element'
    ulElem.append(newElem)
}