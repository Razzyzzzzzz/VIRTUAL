import { createRouter, createWebHistory } from 'vue-router'
const meta=(title:string,description:string)=>({title,description})
const router=createRouter({history:createWebHistory(),scrollBehavior:()=>({top:0}),routes:[
{path:'/',component:()=>import('../pages/HomePage.vue'),meta:meta('Hire Top-Tier Virtual Professionals','200+ successful placements worldwide.')},
{path:'/about',component:()=>import('../pages/AboutPage.vue'),meta:meta('About','Our mission and approach.')},
{path:'/services',component:()=>import('../pages/ServicesPage.vue'),meta:meta('Services','Virtual assistant services.')},
{path:'/for-business',component:()=>import('../pages/ForBusinessPage.vue'),meta:meta('For Business','Request a match with a vetted virtual assistant.')},
{path:'/for-apprentice',component:()=>import('../pages/ForApprenticePage.vue'),meta:meta('For Apprentice','Real-world experience for aspiring VAs.')},
{path:'/blog',component:()=>import('../pages/BlogPage.vue'),meta:meta('Blog','Articles from ApprenticeSync.')},
{path:'/blog/:slug',component:()=>import('../pages/BlogArticlePage.vue'),meta:meta('Article','')},
{path:'/contact-us',component:()=>import('../pages/ContactPage.vue'),meta:meta('Contact Us','Get in touch.')},
{path:'/:p(.*)*',component:()=>import('../pages/NotFoundPage.vue'),meta:meta('Page not found','')}]})
router.afterEach(t=>{document.title=`${t.meta.title} | ApprenticeSync`;document.querySelector('meta[name=description]')?.setAttribute('content',String(t.meta.description||''))})
export default router
