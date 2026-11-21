/* Interactive real-screen gallery — all screenshots supplied by the product team. */
(()=>{ 'use strict';
const list = [{"slug": "dashboard", "title": "Dashboard", "description": "See today’s sales, cash and UPI totals, product stock, low-stock alerts and bills at a glance.", "alt": "Actual sales overview, stock indicators and quick access"}, {"slug": "billing", "title": "Quick billing", "description": "Browse menu categories, select products, scan barcodes, choose Cash, UPI or Credit, and print bills.", "alt": "Browse products, select items and generate a bill"}, {"slug": "checkout", "title": "Billing details", "description": "Review your cart, apply discounts and GST, record payment details and attach customers.", "alt": "Edit billing details, discounts, customer and payment"}, {"slug": "tables", "title": "Table management", "description": "A restaurant-friendly table layout with status indicators and simple table access.", "alt": "Real table layout with occupied and available statuses"}, {"slug": "more", "title": "More & settings", "description": "Find customers, reports, invoice customisation, print settings, barcode tools and business profiles.", "alt": "App sections including reports, invoices and printer settings"}, {"slug": "about", "title": "About Akaora", "description": "View version information, developer credits and company details inside the app.", "alt": "Version and developer information screen"}, {"slug": "welcome", "title": "Launch experience", "description": "The welcome screen your team sees when opening Akaora Inventory.", "alt": "Akaora Inventory loading screen"}, {"slug": "splash", "title": "Splash screen", "description": "The Akaora Inventory identity shown while the application starts.", "alt": "Akaora logo on the app launch screen"}, {"slug": "billing-empty", "title": "Product selection", "description": "Category browsing and products remain visible even when no bill has been started.", "alt": "Product selection screen with category filters"}, {"slug": "tables-added", "title": "Table added", "description": "See the app’s table-management confirmation after creating a new table.", "alt": "Table creation confirmation in the app"}];
const scope=document.querySelector('[data-app-explorer]'); if (!scope) return;
const main=scope.querySelector('.active-app-shot');
const title=scope.querySelector('[data-screen-title]');
const desc=scope.querySelector('[data-screen-description]');
const num=scope.querySelector('[data-screen-number]');
const tabs=[...scope.querySelectorAll('.screen-tab')];
const thumbs=[...document.querySelectorAll('.screen-thumb')];
let active=0;
function pick(i,focus=false){active=(i+list.length)%list.length;const item=list[active];
 main.src='assets/app-ui/'+item.slug+'.webp';main.alt=item.alt;
 title.textContent=item.title;desc.textContent=item.description;num.textContent=String(active+1).padStart(2,'0');
 tabs.forEach((tab,j)=>{tab.classList.toggle('active',j===active);tab.setAttribute('aria-selected',String(j===active));tab.tabIndex=j===active?0:-1});
 thumbs.forEach((tab,j)=>tab.classList.toggle('active',j===active));
 if(focus)tabs[active].focus();
}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>pick(i));tab.addEventListener('keydown',e=>{let next=-1;if(['ArrowDown','ArrowRight'].includes(e.key))next=i+1;if(['ArrowUp','ArrowLeft'].includes(e.key))next=i-1;if(next!==-1){e.preventDefault();pick(next,true)}})});
thumbs.forEach((tab,i)=>tab.addEventListener('click',()=>{pick(i);scope.scrollIntoView({behavior:'smooth',block:'center'})}));
scope.querySelector('[data-prev-screen]').addEventListener('click',()=>pick(active-1));
scope.querySelector('[data-next-screen]').addEventListener('click',()=>pick(active+1));
const modal=document.createElement('dialog');modal.className='app-full-modal';modal.innerHTML='<button type="button" class="modal-close" aria-label="Close full screenshot"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6 18 18M18 6 6 18"/></svg></button><img alt=""><p></p>';document.body.append(modal);
const close=modal.querySelector('button');close.addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
scope.querySelector('[data-open-app-screen]').addEventListener('click',()=>{const item=list[active];const img=modal.querySelector('img');img.src='assets/app-ui/'+item.slug+'.webp';img.alt=item.alt;modal.querySelector('p').textContent=item.title+' · Actual Akaora Inventory Android screenshot';modal.showModal();close.focus()});
})();
