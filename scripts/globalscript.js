function transferTo(link)
{
    window.location.href = link;
}

const mobileNavigator = document.getElementById("mob-nav");
const body  = document.getElementById("body");
let clickState = 0;

function handleMobileMenu()
{
    if(clickState === 0){
        mobileNavigator.style.display = "flex";
        mobileNavigator.style.animation = "mobnav-appear 0.8s cubic-bezier(.12,.72,.26,.9)";
        mobileNavigator.style.animationFillMode = "forwards";
        body.style.overflowY = "hidden";
        clickState = 1;
    }
    else if (clickState === 1)
    {
        mobileNavigator.style.animation = "mobnav-disappear 0.8s cubic-bezier(.12,.72,.26,.9)";
        mobileNavigator.style.animationFillMode = "forwards";
        setTimeout(() => {
            mobileNavigator.style.display = "none";
            body.style.overflowY = "auto";
        }, 800);

        clickState = 0;
    }
    else{
        console.error("Messed up clickState! (reported by 'globalscript.js', function handleMobileMenu())");
        clickState = 0;
    }
}
