var greetings = [
    "hello"
  , "ciao"
  , "welcome"
  , "howdy"
  , "greetings"
  , "hi there!"
  , "halo"
  , "hola"
  , "Good day"
  , "hey"
];
var greeting_id = Math.floor(Math.random() * greetings.length);




const wrapper = document.querySelector('#df-btn')
const config = {
    project: wrapper.getAttribute('project'),
    width: wrapper.getAttribute('width'),
    height: wrapper.getAttribute('height'),
    openText: wrapper.getAttribute('openText'),
    closeText: wrapper.getAttribute('closeText'),
    logo: wrapper.getAttribute('logo'),
    logoDark: wrapper.getAttribute('logoDark')
}

if (!config.project){
    console.warn('Please specify your project ID in attributes!')
}

else {
    const style = document.createElement('style')
    style.innerHTML = `
    .df-btn {
        box-sizing: border-box;
        padding: 0;
        border: 1px solid #dce4ee;
        box-shadow: 0 1px 2px 0 rgba(60,64,67,0.302),0 1px 3px 1px rgba(60,64,67,0.149);
        font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
        background-color: #ffffff;
        border-radius: 18px;
        cursor: pointer;
        transition: box-shadow .18s ease, background-color .18s ease, border-color .18s ease;
        position: fixed;
        bottom: 16px;
        right: 16px;
        margin: 0;
        display: flex;
        flex-direction: column;
        z-index: 999;
        overflow: hidden
    }

    .df-btn-text {
        min-width: 56px;
        color: #172238;
        display: inline-flex;
        align-items: center;
        font-weight: 500;
        letter-spacing: .25px;
        transition: color .18s ease;
        padding: 0 24px 0 0;
        font-size: .875rem;
        height: 48px
    }

    .df-btn-text:before {
        min-width: 56px;
        height: 48px;
        background-position: center;
        background-repeat: no-repeat;
        background-size: 24px;
        background-image: url('${config.logo || 'assets/logo.svg'}');
        content: ''
    }

    .df-btn:hover {
        box-shadow: 0 1px 3px 0 rgba(60,64,67,0.302), 0 4px 8px 3px rgba(60,64,67,0.149)
    }

    .df-btn:not(.df-closed){
        width: min(${config.width || '320px'}, calc(100vw - 32px));
        border-radius: 18px;
        box-shadow: 0 18px 48px rgba(24, 39, 61, .22)
    }

    .df-btn:not(.df-closed) > .df-btn-text:before {
        background-image: url('assets/close.svg')
    }

    .df-btn-content {
        display: block;
        border: 0;
        height: min(${config.height || '400px'}, calc(100vh - 88px));
        width: min(${config.width || '320px'}, calc(100vw - 32px));
        transition: all .25s ease;
        opacity: 1;
        box-sizing: border-box
    }

    .df-btn:not(.df-closed) > .df-btn-content {
        padding-bottom: 16px;
    }

    .df-closed > .df-btn-content {
        width: 0;
        height: 0;
        opacity: 0
    }

    :root[data-theme="dark"] .df-btn {
        background-color: #151e2f;
        border-color: #29364a
    }

    :root[data-theme="dark"] .df-btn-text {
        color: #edf3fa
    }

    :root[data-theme="dark"] .df-btn-text:before {
        background-image: url('${config.logoDark || 'assets/logo_dark.svg'}')
    }

    :root[data-theme="dark"] .df-btn:not(.df-closed) > .df-btn-text:before {
        background-image: url('assets/close_dark.svg')
    }

    @media screen and (max-width: 420px){
        .df-btn {
            bottom: 10px;
            right: 10px
        }

        .df-btn:not(.df-closed) {
            width: calc(100vw - 20px);
            border-radius: 16px
        }

        .df-btn:not(.df-closed) > .df-btn-content {
            width: 100%;
            height: min(520px, calc(100vh - 82px));
            padding-bottom: 0px
        }

        .df-btn-text {
            height: 46px
        }

        .df-btn-content {
            height: min(520px, calc(100vh - 82px))
        }
    }`

    document.head.appendChild(style)
    document.write(`
        <button class="df-btn df-closed" onclick="dfToggle()" aria-label="Open chat" aria-expanded="false" aria-controls="portfolio-chat-frame">
            <div class="df-btn-text"><strong>${greetings[greeting_id]}</strong></div>
            <iframe class="df-btn-content" id="portfolio-chat-frame" src="AI.html" title="Chat with Dimas's portfolio assistant" aria-hidden="true"></iframe>
        </button>
    `)

    let dfToggled = false
    window.dfToggle = () => {
        const button = document.querySelector('.df-btn')
        const text = document.querySelector('.df-btn-text')
        if (!button || !text) return

        dfToggled = !dfToggled
        button.classList.toggle('df-closed', !dfToggled)
        button.setAttribute('aria-expanded', String(dfToggled))
        button.setAttribute('aria-label', dfToggled ? 'Close chat' : 'Open chat')
        button.querySelector('.df-btn-content').setAttribute('aria-hidden', String(!dfToggled))
        text.innerText = dfToggled ? (config.closeText || 'Close') : (config.openText || 'Chat')
    }
}
