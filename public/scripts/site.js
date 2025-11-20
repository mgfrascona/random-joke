(async () => {
    const h2 = document.querySelector('h2')
    const h3 = document.querySelector('h3')
    const button = document.querySelector('button')

    button.addEventListener('click', async () => {
        const response = await fetch('/api/v1/random-joke')
        const data = await response.json()
        h3.textContent = data.joke
        h2.textContent = data.punchline
    })
})()