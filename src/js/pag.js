const paginasTotales = 20
const chuncks = 6
const pages = Array.from({ length: paginasTotales }, (_, i) => i + 1)


let hash = {}

console.log(pages)
console.log('map:')
/*
pages.map(
    (page, n, a) => {
        console.log('   page:', page)
        let chunck = Math.round(((page * chuncks) + chuncks - 1) / paginasTotales)
        hash[chunck] = page
        a[n] = { 'page': page, 'chunck': chunck}
        return hash
    }

)
console.log('pages: ', pages)
*/
console.log('paginasTotales', paginasTotales, 'chuncks', chuncks)



