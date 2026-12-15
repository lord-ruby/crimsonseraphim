window.onload = init;

function init(){
    var path = window.location.pathname;
    var page = path.split("/").pop();
    var extra = ""
    if (page == "gallery.html") {
        const array = [
            "new1.webp",
            "new2.png",
            "new3.webp",
            "ouushii.png",
            "ANGEL.png",
            "ass.png",
            "bafkreiagxpju6kz67e6fh2y4lx36d5limoko6jawdgoulhoia4phs6njcy.webp",
            "bafkreiaj5eqyyopisxmduowqgknjwnplwzz5cuvaspf46rbahws2jrpy5a.webp",
            "bafkreibgymnk7qyd3ahk2mpwc6dqy6a6tt4lciuugekbwbovmx4fcyickm.webp",
            "bafkreic3r3uucf7ir54e33stsvl2nny5ztxdtvxgvpokrmhtvto5j72rsm.webp",
            "bafkreicljfpomdsz2fl5pixgpnj7v6qbrpkjgu2qowwmucvjkqmpemnu7e.webp",
            "bafkreicz2qoe64gpbsmnlrtbgt76mhzzzro2foki4svcs3zixszp2bs3uq.webp",
            "bafkreid4myamb4nzlmiopc5jjjtp7r7vblvutr32qbhtt5tyk7jhhual6q.webp",
            "bafkreiddeaqc5jakf6thmxsq57sqa3na43ac5mgufgexazxl7hicljaewq.webp",
            "bafkreielu2ripwbtaw2aqqqnq5msf4abgylpgum4a73vy2kyebslv5mlsi.webp",
            "bafkreien3bfalt5qp4wj5qpvvd7vnislybm5c6tdqe2jrj5ojfc3ziea7i.webp",
            "bafkreiex7xe4jemqepmamg7fa55g3k6pefaqqo6uu7cjxyxp76jbxgcnxi.webp",
            "bafkreif6p5dfzs7appdfbfsyk3ngoec3qn62wajszwz6yy6wc3uan3adm4.webp",
            "bafkreifgdcqkdogdrul7lv5tmwymlszqiynpz4rqvod22kzp6kswoixzxu.webp",
            "bafkreigfslgdykavgkfx5ws364ggtewmbr32y6su5c44pojz2gy4xoisd4.webp",
            "bafkreigh2nxvrzofzhwomx5vbit2mf62sjn4ifkp5szrey2nabv3kulqu4.webp",
            "knight.gif",
            "prismaticform.webp",
            "PUPPYDOG2.png",
            "rgb.gif",
            "SPARKLERUBY.png",
            "TAUR.png"



        ]
        var i = 0;
        array.forEach((e) => {
            extra = extra + `
                <div id = "img_sub">
                    <img src = "gallery/`+e+`" id = "ruby2">
                </div>
            `

        })
    }
    document.body.innerHTML = `
        <div id = "main">
            <img src="sticker_paw.gif" id="sticker">
            <br>
            <span id = "icons">
                <a href = "https://ko-fi.com/crimsonseraphim"><img src="icon_kofi.png" id="icon"></a>
                <a href = "https://bsky.app/profile/crimson-seraphim.bsky.social"><img src="icon_bluesky.png" id="icon"></a>
                <a href = "https://www.tumblr.com/crimsonseraphim"><img src="icon_tumblr.png" id="icon"></a>
                <a href = "https://www.youtube.com/@crimsonseraphim"><img src="icon_youtube.png" id="icon"></a>
                <a href = "https://www.instagram.com/crimsonseraphim666/"><img src="icon_instagram.png" id="icon"></a>
                <a href = "https://steamcommunity.com/id/crimsonseraphim/"><img src="icon_steam.png" id="icon"></a>
                <a href = "https://github.com/lord-ruby"><img src="icon_github.png" id="icon"></a>
                <a href = "https://en.pronouns.page/@crimsonseraphim"><img src="icon_pronouns.png" id="icon"></a>
            </span>
            <br>
            <span>
                <img src="glitter-text.gif" id="glitter-text">
            </span>
            <br>
            <br>
            <br>
            <br>
            <br>
            <span id = "icons">
                <img src="sticker_angel.gif" id="icon_large">
                <img src="sticker_moon.gif" id="icon_large">
                <img src="sticker_neuter.gif" id="icon_large">
                <img src="sticker_puppies.gif" id="icon_large">
                <img src="sticker_wink.gif" id="icon_large">
                <img src="sticker2_angel.gif" id="icon_large">
                <img src="sticker2_beware.gif" id="icon_large">
                <img src="sticker2_butterfly.gif" id="icon_large">
                <img src="sticker2_dreams.gif" id="icon_large">
                <img src="sticker2_doggirl.gif" id="icon_large">
                <img src="sticker2_idiot.gif" id="icon_large">
                <img src="sticker_impenitent.gif" id="icon_large">
                <img src="sticker2_lemons.gif" id="icon_large">
                <img src="sticker2_naughty.gif" id="icon_large">
                <img src="sticker2_trans.png" id="icon_large">
                <img src="sticker2_paws.jpg" id="icon_large">
                <img src="sticker2_truth.gif" id="icon_large">
                <img src="abortion.webp" id="icon_large">
                <img src="hrt.webp" id="icon_large">
            </span>
            <br>
            ` 
            +
            extra
            +
            document.body.innerHTML
            +
            `
            <br>
                <div id = "center">
                `
                +
                (page != "index.html" && page != "" ? `
                <div id = "main_sub">
                    <a href= "/crimsonseraphim" id = "button_link">
                        <img src = "buttons/home.png" id = "button_sub">
                        <br>
                        <div id = "button_link">GO BACK</div>
                    </a>
                </div>` : "")
                +
                (page != "system.html" ? `
                <div id = "main_sub">
                    <a href= "system.html" id = "button_link">
                        <img src = "buttons/plural.jpg" id = "button_sub">
                        <br>
                        <div id = "button_link">SYSTEM INFORMATION</div>
                    </a>
                </div>` : "")
                +
                (page != "gallery.html" ? `
                <div id = "main_sub">
                    <a href= "gallery.html" id = "button_link">
                        <img src = "buttons/gallery.png" id = "button_sub">
                        <br>
                        <div id = "button_link">GALLERY</div>
                    </a>
                </div>` : "")
                +
                `
                </div>
            <br>
            <img src="Wildcard.gif" id="icon_large2">
            <br>
            <span id = "buttons">
                <a href="https://bsky.app/profile/styxvii.bsky.social"><img src="buttons/styxvii.png" id="icon"></a>
                <a href="https://gorepup.com"><img src="buttons/gorepupcom.gif" id="icon"></a>
                <a href="https://maia.crimew.gay"><img src="buttons/maia.crimew.gay.png" id="icon"></a>
                <a href="https://sinkdog.com"><img src="buttons/sinkdog.png" id="icon"></a>
                <a href="https://meowwolf.com/visit/las-vegas"><img src="buttons/omegamart.png" id="icon"></a>
            </span>
            <br>
            <span id = "buttons">
                <a href="https://scp-wiki.wikidot.com/"><img src="buttons/scp.gif" id="icon"></a>
                <a href="https://homestuck.com/"><img src="buttons/sburb.gif" id="icon"></a>
                <a href="https://store.steampowered.com/app/2088840/Picayune_Dreams/"><img src="buttons/picayune_dreams.png" id="icon"></a>
                <img src="buttons/dream.gif" id="icon">
                <img src="buttons/hash_now.gif" id="icon">
            </span>
        </div>
    `
}