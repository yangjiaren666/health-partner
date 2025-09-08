// 移动端菜单切换
const navToggleButton = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
if (navToggleButton && siteNav) {
    navToggleButton.addEventListener('click', () => {
        const expanded = navToggleButton.getAttribute('aria-expanded') === 'true';
        navToggleButton.setAttribute('aria-expanded', String(!expanded));
        siteNav.classList.toggle('show');
    });
}

// 年份
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
}

// 表单基础校验（用于 contact.html）
export function validateContactForm(form) {
    const name = form.querySelector('input[name="name"]');
    const email = form.querySelector('input[name="email"]');
    const message = form.querySelector('textarea[name="message"]');
    if (!name || !email || !message) return false;
    const emailOk = /\S+@\S+\.\S+/.test(email.value);
    return name.value.trim().length > 0 && emailOk && message.value.trim().length > 5;
}

