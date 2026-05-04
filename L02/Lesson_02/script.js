// // async function fetchUser() {
// //     try {
// //         const response = await fetch('https://jsonplaceholder.typicode.com/todos')
// //         if(!response.ok) {
// //             throw new Error()
// //         }
// //         const data = await response.json()

// //         console.log(data)
// //         data.forEach(item => renderTitle(item))
// //     } catch(e) {
// //         console.error(`error occured by incorrect URL `)
// //     }
// // }

// // const result = fetchUser()

// // function renderTitle(data) {
// //     const item = document.createElement('div')
// //     item.textContent = data.title
// //     document.body.append(item)
// // }

// // На каждый из этих путей отправьте запросы чрез async await и выведите в консоль то что прилетает (не копируйте, потренируйте синтаксис)
// async function myFirstAsyncFunction(){
//     try{
//         const response = await fetch('https://jsonplaceholder.typicode.com/posts')
//         if(!response.ok) {
//             throw new Error()
//         }
//         const data = await response.json()
//         console.log(data)
//     }catch(error){
//         console.error('error in URL')
//     }
// }
// myFirstAsyncFunction()

// async function myFirstAsyncFunctionComments(){
//     try{
//         const response = await fetch('https://jsonplaceholder.typicode.com/comments')
//         if(!response.ok) {
//             throw new Error()
//         }
//         const data = await response.json()
//         console.log(data)
//     }catch(error){
//         console.error('error in URL')
//     }
// }
// myFirstAsyncFunctionComments()

// async function getAlbums(){
//     try{
//         const data = await fetch('https://jsonplaceholder.typicode.com/albums')
//         if(!data.ok){
//             throw new Error()
//         }
//         const result = await data.json()
//         result.forEach(item => {
//             const p=document.createElement('p')
//             p.textContent=item.title
//             document.body.append(p)
//         });
//     }catch(e){
//         console.error('Error in URL')
//     }
// }
// getAlbums()

// async function getPhotos(){
//     try{
//         const data = await fetch('https://jsonplaceholder.typicode.com/photos')
//         if(!data.ok){
//             throw new Error()
//         }
//         const photos = await data.json()
//         photos.forEach(item => {
//             const h3=document.createElement('h3')
//             h3.textContent=item.title
//             document.body.append(h3)
//         });
//     }catch(e){
//         console.error('Error in URL')
//     }
// }
// getPhotos()

// async function getTodos(){
//     try{
//         const todos = await fetch('https://jsonplaceholder.typicode.com/todos')
//         if(!todos.ok){
//             throw new Error()
//         }
//         const data = await todos.json()
//         data.forEach(item => {
//             const h1=document.createElement('h1')
//             h1.textContent=item.title
//             document.body.append(h1)
//         });
//     }catch(e){
//         console.error('Error in URL')
//     }
// }
// getTodos()

// async function getUsers(){
//     try{
//         const data = await fetch('https://jsonplaceholder.typicode.com/users')
//         if(!data.ok){
//             throw new Error()
//         }
//         const res = await data.json()
//         res.forEach(item => {
//             const h1=document.createElement('h1')
//             h1.textContent=item.title
//             document.body.append(h1)
//         });
//     }catch(e){
//         console.error('Error in URL')
//     }
// }
// getUsers()

async function getCartItem(){
    try{
        const data = await fetch('https://67d8614700348dd3e2a74a1c.mockapi.io/api/mach-17/cart')
        if(!data.ok){
            throw new Error()
        }
        const res = await data.json()
        console.log(res)
        const container = document.createElement('div')
        container.classList='container'
        document.body.append(container)
        res.forEach(item => {
            const itemBlock = document.createElement('div')
            itemBlock.classList='item_block'
            const number = document.createElement('span')
            number.textContent='Kроссовки №'+item.id
            number.classList='number'
            const img = document.createElement('img')
            img.src = item.image
            img.className='image_item'
            const name = document.createElement('p')
            name.textContent=item.name
            name.classList='name_item'
            const price = document.createElement('h3')
            price.textContent='Price: '+item.price+'€'
            price.className='price'
            const btn = document.createElement('button')
            btn.textContent='Добавить в корзину'
            btn.classList='btn'
            itemBlock.append(number, img, name, price, btn)
            container.append(itemBlock)
        });
    }catch(e){
        console.error('Error in URL')
    }
}
getCartItem()

