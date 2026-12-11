import { getCssRule, removeCssPropertyFromRule } from "../../tools/util.js";
import { customReplaceState } from "../../tools/route_loader.tool.js"


const body = document.querySelector('body');
const profileDetails = document.querySelector('.profile-details');
const profileDetailShortcut = document.querySelector('.profile-details-shortcut');
const profileDetailShadow = document.querySelector('.profile-details-shadow');
const profileDetailShortcutIcon = document.querySelector('.bxs-user-circle');
const workFilterShortcutIcon = document.querySelector('.bx-dots-vertical-rounded');
const main = document.querySelector('main');
const mainFirstDiv = document.querySelector('main > div');
const expandCollapseButton = document.querySelector('.main-content .collapse-expand-sidebar');


function profilHandler() {
    let profileDetailsRules = getCssRule('portfolio-style.css', '.profile-details');
    let expandCollapseButtonRules = getCssRule('portfolio-style.css', '.main-content .collapse-expand-sidebar')
    let bodyRules = getCssRule('portfolio-style.css', 'body');
    let mainRules = getCssRule('portfolio-style.css', 'main');

    profileDetailShortcut.addEventListener('click', () => {
        profileDetails.style.transform = 'translateX(0px)';
        profileDetailShadow.classList.add('show');
    });

    profileDetailShadow.addEventListener('click', () => {
        profileDetails.style.transform = '';
        profileDetailShadow.classList.remove('show');
    });

    expandCollapseButton.addEventListener('click', () => {
        if (!mainFirstDiv.classList.contains('sidebar-collapse')) {
            profileDetailsRules.style['transform'] = 'translateX(-350px)';
            profileDetailsRules.style['position'] = 'absolute';
            profileDetailsRules.style['top'] = '0';
            profileDetailsRules.style['left'] = '0';
            expandCollapseButtonRules.style['left'] = '0';
            mainFirstDiv.classList.add('sidebar-collapse');
            expandCollapseButton.innerHTML = `<i class='bx bx-chevron-right'></i>`;
            bodyRules.style['display'] = 'flex';
            bodyRules.style['justify-content'] = 'center';
            bodyRules.style['align-items'] = 'center';
            mainRules.style['width'] = '90%';
        } else {
            removeCssPropertyFromRule(profileDetailsRules, 'transform');
            removeCssPropertyFromRule(profileDetailsRules, 'position');
            removeCssPropertyFromRule(profileDetailsRules, 'top');
            removeCssPropertyFromRule(profileDetailsRules, 'left');
            expandCollapseButton.innerHTML = `<i class='bx bx-chevron-left'></i>`;
            removeCssPropertyFromRule(bodyRules, 'display');
            removeCssPropertyFromRule(bodyRules, 'justify-content');
            removeCssPropertyFromRule(bodyRules, 'align-items');
            mainRules.style['width'] = '100vw';
            expandCollapseButtonRules.style['left'] = '-40px';
            mainFirstDiv.classList.remove('sidebar-collapse');
        }
    });
}

function proceedAfterOrder() {
    const proceedBtn = document.querySelector('.proceed-after-order-button');
    proceedBtn.addEventListener('click', () => {
        customReplaceState(null, null, '/');
    });
}


export {
    profilHandler as profile,
    proceedAfterOrder,
}