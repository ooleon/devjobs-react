class DevJobsAvatar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({mode:"open"});
    }
    customURL(service, user){
        var url=`https://unavatar.io/${service}/${user}`
        return url;
    }

    render() {
        const user = this.getAttribute('user') ?? 'google'
        const service = this.getAttribute('service') ?? 'github'
        const size = this.getAttribute('size') ?? '40'
        const url = this.customURL(service, user)
        this.shadowRoot.innerHTML = `
        <style>
            img{
            width: ${size}px; 
            height: ${size}px;
            border-radius: 9999px;
            }
        </style>

        <img 
        src="${url}" 
        alt='Avatar de ${user}'
        class="avatar"
        />
        `
     }
    
    connectedCallback(){
        this.render()
    }

}

/*
El nombre siempre debe llevar un guión 
para los Elemenos personalizados customElements.
 */
customElements.define("devjobs-avatar",DevJobsAvatar)

