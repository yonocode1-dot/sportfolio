import { createRouter, createWebHistory } from 'vue-router';

import wwPage from './views/wwPage.vue';

import { initializeData, initializePlugins, onPageUnload } from '@/_common/helpers/data';

let router;
const routes = [];

function scrollBehavior(to) {
    if (to.hash) {
        return {
            el: to.hash,
            behavior: 'smooth',
        };
    } else {
        return { top: 0 };
    }
}

 
/* wwFront:start */
import pluginsSettings from '../../plugins-settings.json';

// eslint-disable-next-line no-undef
window.wwg_designInfo = {"id":"5cf59aaa-bf45-4fd5-b9cb-632e38d53598","homePageId":"932c43bb-103e-4890-b666-49d9845f6a08","authPluginId":"f5856798-485d-47be-b433-d43d771c64e1","baseTag":null,"defaultTheme":"light","langs":[{"lang":"en","default":true}],"background":{},"workflows":[{"id":"b0c772f5-c54a-4463-999a-17ca435aa4af","name":"Check Authentication","actions":{"f5b0a1c8-7f77-40c2-98cc-0d536238fdce":{"id":"f5b0a1c8-7f77-40c2-98cc-0d536238fdce","code":"// Check if user is already authenticated (e.g. from localStorage)\nconst isAuthenticated = localStorage.getItem('sportfolio_authenticated');\n\nif (isAuthenticated === 'true') {\n  variables['183c3d67-3233-4777-8a66-8bda9345bf38'] = true;\n} else {\n  variables['183c3d67-3233-4777-8a66-8bda9345bf38'] = false;\n}\n\n// Close mobile menu on page load\nvariables['c7262445-d31f-4c7e-a848-a301509e7a39'] = false;\n\n// Reset loading states\nvariables['4fc730ad-03a5-4ef1-95fb-738f317925c5'] = false;\nvariables['5fa4068c-e7ea-4a4c-bc1f-92eb14162969'] = false;","next":null,"type":"custom-js"}},"trigger":"onload","description":"Checks if user is authenticated on page load","firstAction":"f5b0a1c8-7f77-40c2-98cc-0d536238fdce","firstErrorAction":null},{"id":"a4198711-c73a-47b2-b29d-1667e0c49ac6","name":"Initialize Smooth Scroll","actions":{"49c4b7fb-1601-4883-8f46-79cc8802787a":{"id":"49c4b7fb-1601-4883-8f46-79cc8802787a","code":"// Set smooth scroll behavior for the entire page\ndocument.documentElement.style.scrollBehavior = 'smooth';\n\n// Add event listener to all anchor links for smooth scrolling\nconst anchorLinks = document.querySelectorAll('a[href^=\"#\"]');\nanchorLinks.forEach(link => {\n  link.addEventListener('click', function(e) {\n    const href = this.getAttribute('href');\n    if (href !== '#') {\n      e.preventDefault();\n      const targetElement = document.querySelector(href);\n      if (targetElement) {\n        targetElement.scrollIntoView({\n          behavior: 'smooth'\n        });\n      }\n    }\n  });\n});","next":null,"type":"custom-js"}},"trigger":"onload","description":"Sets up smooth scrolling behavior for the page","firstAction":"49c4b7fb-1601-4883-8f46-79cc8802787a","firstErrorAction":null}],"pages":[{"id":"c49eb134-ec46-4724-9bf6-94967af9dabd","linkId":"c49eb134-ec46-4724-9bf6-94967af9dabd","name":"forgetpassword","folder":null,"paths":{"en":"forgetpassword","default":"forgetpassword"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"3f82bcc2-9bf8-4272-9226-c23ed9e40654","sectionTitle":"Main Container","linkId":"49f9116d-0aaf-45a0-82f1-bf1349f47511"}],"pageUserGroups":[],"title":{},"meta":{"desc":{},"keywords":{},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":""},{"id":"44b67614-2ee1-40f5-a92d-8377a014f2ff","linkId":"44b67614-2ee1-40f5-a92d-8377a014f2ff","name":"Mining","folder":"","paths":{"en":"mining","default":"mining"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"ff5724ec-7395-40f6-8816-acdc8e0f8645","sectionTitle":"Header Section","linkId":"4276a335-283f-4138-b814-52afef8c8788"},{"uid":"21182145-2783-4076-829a-3614ce4c035d","sectionTitle":"Mining Status Section","linkId":"2db3dd4e-8311-4ed0-8e66-5dc9e4fd8fc4"},{"uid":"3de6123c-2d37-47d1-9dfe-b5ddd675e308","sectionTitle":"Mining Efficiency Section","linkId":"261ba6e8-c77e-4b5c-a827-d81a76300ba6"},{"uid":"07869cdb-731a-47d6-a45e-31c9b39eb983","sectionTitle":"Mining History Section","linkId":"394c7e5a-4f30-42b5-b54a-47549073eba9"},{"uid":"c0ce284c-3201-4f66-8d90-cc96d32e6896","sectionTitle":"Premium Features Section","linkId":"2f830015-2e4b-41d1-8009-a788bbc2aeb5"},{"uid":"530a0647-25d5-4bf2-94e5-50f89c5e7f07","sectionTitle":"Mining Tips Section","linkId":"b57ae20f-abb2-4abf-8847-fd38d84998c7"},{"uid":"8a78c647-e5aa-4b93-a302-ddd14359c6aa","sectionTitle":"Mobile Controls Section","linkId":"caf4fab6-7bc4-4d0d-b6d4-0d7e5ae45a25"},{"uid":"76269ead-c718-4e82-b18d-6de7d463aa7e","sectionTitle":"Bottom Navigation","linkId":"20858c6e-9c49-4935-a7d0-a747d5aa322f"}],"pageUserGroups":[],"title":{"en":"Player Mining"},"meta":{"desc":{"en":"Mining page with player selection, progress bar, shares count, and player stats."},"keywords":{"en":"mining, player shares, sportfolio"},"socialDesc":{"en":"Mine player shares and track progress."},"socialTitle":{"en":"Player Mining"}},"metaImage":""},{"id":"932c43bb-103e-4890-b666-49d9845f6a08","linkId":"932c43bb-103e-4890-b666-49d9845f6a08","name":"Home","folder":null,"paths":{"en":"home","default":"home"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"aa6e0229-0cc7-4883-a836-7f4c5b33e31d","sectionTitle":"Hero Section","linkId":"9aeb4e77-86dd-4ee1-8dee-8a9e36b8036b"},{"uid":"edb727cf-52f8-470e-a963-84a84a18569b","sectionTitle":"Fixed Navigation Bar","linkId":"5f8f5a71-4c5a-4d92-92ee-dc8a68295c2b"},{"uid":"a1a7bc1d-678f-4aa1-bd67-10dc1dbb847b","sectionTitle":"Market Data Section","linkId":"79c99f29-6c51-4013-93c7-eff70849e3e1"},{"uid":"6175f8d3-2c54-43df-a719-13d73c4a5496","sectionTitle":"Navigation Bar","linkId":"ce23097f-614f-42b1-8ab7-95dec35e85b7"},{"uid":"440e88a6-eed1-4f2d-9241-7bfced201f58","sectionTitle":"Features Section","linkId":"0dac3965-62d2-4af7-9047-534b33b6e947"},{"uid":"bf92877d-017f-43b6-99c7-d8788cf30140","sectionTitle":"Why Choose Section","linkId":"91871534-989e-46a9-a26b-7d4cfd4f79a1"},{"uid":"03c9441e-2aaf-4bab-ae3b-873cc3e57a85","sectionTitle":"Pricing Section","linkId":"c6cf87b9-d77a-4fd2-8871-ba4054cb326e"},{"uid":"a27922ef-0d42-4070-af9e-797704b52654","sectionTitle":"Stats Section","linkId":"f26cc1a4-03dd-4eb9-abb9-5b7b29cd3e22"},{"uid":"8a9e5ca2-1b28-4935-a10c-dd43fba3cf4e","sectionTitle":"Footer Section","linkId":"ba6006cb-7e69-4a1e-b144-753d5214cbd2"},{"uid":"6cf8d6f6-fe13-4778-8887-a843d69c4bd8","sectionTitle":"Mobile Menu","linkId":"8883ff16-131d-45ff-b32d-bc28c579d2fc"}],"pageUserGroups":[],"title":{"en":"","fr":"Vide | Commencer à partir de zéro"},"meta":{"desc":{},"keywords":{},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":""},{"id":"1cfb7f6f-9062-4f31-a498-10bb40b20355","linkId":"1cfb7f6f-9062-4f31-a498-10bb40b20355","name":"Settings","folder":"","paths":{"en":"settings","default":"settings"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"9d2b9110-5333-44bd-bd69-880ca3efd493","sectionTitle":"Navbar Section","linkId":"b5814572-85e7-4cc9-b8ce-b1fb8c5a5d45"},{"uid":"d12a5047-3807-4880-9c69-d491bece2879","sectionTitle":"Main Section","linkId":"5724f40a-512d-4eeb-903a-860d958305b4"}],"pageUserGroups":[],"title":{"en":"Settings"},"meta":{"desc":{"en":"Settings page with account info, notifications, privacy, payment, and support options."},"keywords":{"en":"settings, account, sportfolio"},"socialDesc":{"en":"Manage your Sportfolio account settings."},"socialTitle":{"en":"Settings"}},"metaImage":""},{"id":"b0fe2ef1-ce1b-40c7-8d89-159959e609b8","linkId":"b0fe2ef1-ce1b-40c7-8d89-159959e609b8","name":"Signup","folder":"","paths":{"en":"signup","default":"signup"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"bd91fb27-3235-4595-9985-eefe077ce2bf","sectionTitle":"Main Container","linkId":"adf13904-bc15-4527-bbc9-25e19add39c4"}],"pageUserGroups":[],"title":{"en":"Create Sportfolio Account"},"meta":{"desc":{"en":"Multi-step signup form for new Sportfolio users with terms acceptance."},"keywords":{"en":"signup, registration, sportfolio"},"socialDesc":{"en":"Register to start trading sports shares."},"socialTitle":{"en":"Create Sportfolio Account"}},"metaImage":""},{"id":"6444c1d8-67bb-4189-b52e-34933c9d6d76","linkId":"6444c1d8-67bb-4189-b52e-34933c9d6d76","name":"Dashboard","folder":"","paths":{"en":"dashboard","default":"dashboard"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"a56ea60a-4578-46f4-aa83-674a7e65bdbe","sectionTitle":"Header Section","linkId":"5509b8e8-f135-4971-9a5b-0e71d7e1017f"},{"uid":"cf0216a6-21d4-4d18-91c6-4cf3ba004231","sectionTitle":"Main Content","linkId":"32a89a23-6e11-4230-ba8e-30e336404ddd"},{"uid":"3252e990-f9a3-4d69-95ff-a023fa9e9e7b","sectionTitle":"Bottom Navigation","linkId":"cbe64240-0cf8-436f-84d9-10dc456ea5f9"}],"pageUserGroups":[],"title":{"en":"Sportfolio Dashboard"},"meta":{"desc":{"en":"User dashboard with mining status, portfolio summary, recent activity, and quick actions."},"keywords":{"en":"dashboard, mining, portfolio, sportfolio"},"socialDesc":{"en":"Overview of your mining, portfolio, and recent activity."},"socialTitle":{"en":"Sportfolio Dashboard"}},"metaImage":""},{"id":"2e347ea1-43ef-4a2b-bd0d-2e4e4b9872f2","linkId":"2e347ea1-43ef-4a2b-bd0d-2e4e4b9872f2","name":"Profile","folder":"","paths":{"en":"profile","default":"profile"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"b0a6524d-d75c-4df4-bf68-9ed9d778a548","sectionTitle":"Navbar Section","linkId":"a11b138f-4efb-48e0-9a12-cf14c1da6207"},{"uid":"baec988b-f1ea-43b4-9c26-632a09137314","sectionTitle":"Main Container","linkId":"947b435c-1f63-4f8e-96eb-89d58223287d"}],"pageUserGroups":[],"title":{"en":"User Profile"},"meta":{"desc":{"en":"Profile page with avatar, stats, badges, rank, recent activity, and settings access."},"keywords":{"en":"profile, user, sportfolio"},"socialDesc":{"en":"Manage your Sportfolio profile and view achievements."},"socialTitle":{"en":"User Profile"}},"metaImage":""},{"id":"256172e7-ccb9-42ba-93c6-a5472e76c925","linkId":"256172e7-ccb9-42ba-93c6-a5472e76c925","name":"Contests","folder":"","paths":{"en":"contests","default":"contests"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"95704cab-d071-405e-8998-d3b2a187c7ae","sectionTitle":"Header Section","linkId":"f5e84644-78dc-411f-9cd1-4f77ca3e554e"},{"uid":"f254ea34-072d-4788-bd02-ebb07efe2809","sectionTitle":"Available Contests Section","linkId":"a9b20540-da97-4f03-a00f-8d99698f3546"},{"uid":"588d5c12-c11f-443a-bf65-e380047acd3a","sectionTitle":"My Contests Section","linkId":"c3aa0582-619a-4368-a89f-8f277363d46d"},{"uid":"63387a23-2005-4f81-84cf-945e0030df63","sectionTitle":"Contest Rules Section","linkId":"7a47812a-b8a0-460c-b414-43515dca5a39"},{"uid":"5b79ece4-a9b0-4f77-8f91-79cfff4f654e","sectionTitle":"Bottom Navigation","linkId":"f71a377b-9191-43db-bd3e-377837317c97"}],"pageUserGroups":[],"title":{"en":"Contests"},"meta":{"desc":{"en":"Contests page with available contests, entry interface, live leaderboards, prize info, and history."},"keywords":{"en":"contests, competitions, sportfolio"},"socialDesc":{"en":"Compete in Sportfolio contests and check leaderboards."},"socialTitle":{"en":"Contests"}},"metaImage":""},{"id":"d146a463-f49e-426c-b014-88082772fa74","linkId":"d146a463-f49e-426c-b014-88082772fa74","name":"Portfolio","folder":"","paths":{"en":"portfolio","default":"portfolio"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"5dbbf497-feff-474d-9520-6b6f2d42af71","sectionTitle":"Header Section","linkId":"464f81f2-33ea-4bb7-aac3-0281951bc305"},{"uid":"45114a65-db20-45fb-bf6d-6a8cf1dc0a19","sectionTitle":"Holdings Section","linkId":"56cc40d8-c91d-4a4b-8fec-8b4157e5b733"},{"uid":"ae319ba6-6f3d-488a-a67f-df8c4cc4b699","sectionTitle":"Transactions Section","linkId":"42f9688f-2712-4c1b-9a07-8541f0dd151d"},{"uid":"9ac39cbd-75e2-49f5-ab26-9c9fd6a0d9af","sectionTitle":"Analytics Section","linkId":"4c70141d-0357-4e6a-8df3-b0ea78f37140"},{"uid":"ef6cabea-b36c-42d7-96dc-0ec9de5550b8","sectionTitle":"Bottom Navigation","linkId":"3d0de4d3-a83a-4b01-8939-2f501f87d5ca"}],"pageUserGroups":[],"title":{"en":"Portfolio"},"meta":{"desc":{"en":"Portfolio page showing holdings, performance metrics, transaction history, profit/loss, and asset allocation."},"keywords":{"en":"portfolio, holdings, sportfolio"},"socialDesc":{"en":"View your player holdings and performance."},"socialTitle":{"en":"Portfolio"}},"metaImage":""},{"id":"f55dbf45-7013-4fd7-b675-7ebeb419f827","linkId":"f55dbf45-7013-4fd7-b675-7ebeb419f827","name":"Marketplace","folder":"","paths":{"en":"marketplace","default":"marketplace"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"f41d994b-4349-4689-91b6-d9ce31384691","sectionTitle":"Header Section","linkId":"83370c39-4291-452a-9e86-265f9639ffb4"},{"uid":"80f08550-51b5-43c0-a1a7-9edabd8bc6b7","sectionTitle":"Market Stats Section","linkId":"0317e635-e8c4-46d2-988c-dd4e64267e56"},{"uid":"839619a1-2c40-4999-9585-f88cd87d7c1b","sectionTitle":"Players Section","linkId":"2b6483ef-d825-4efc-ad74-103a56ed1eb1"},{"uid":"5bfdcd02-338d-4542-9c7a-81cfa95e23d3","sectionTitle":"Orders Section","linkId":"95ff2707-d76c-49cf-b45c-f7a5e1806ccb"},{"uid":"b25d7fa0-147f-4667-9ffd-ba5d4be341d2","sectionTitle":"Bottom Navigation","linkId":"02d5b1c8-5727-4505-ac50-35a58d5bb612"}],"pageUserGroups":[],"title":{"en":"Marketplace"},"meta":{"desc":{"en":"Marketplace page with player listings, search, price charts, buy/sell forms, and order book."},"keywords":{"en":"marketplace, trading, sportfolio"},"socialDesc":{"en":"Trade player shares in the marketplace."},"socialTitle":{"en":"Marketplace"}},"metaImage":""},{"id":"f2203ebe-0f9c-448a-9e07-4cbfa87d034e","linkId":"f2203ebe-0f9c-448a-9e07-4cbfa87d034e","name":"Login","folder":"","paths":{"en":"login","default":"login"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"e33cf1d7-6110-4eec-a5a6-f98979f001ad","sectionTitle":"Background Section","linkId":"19b86928-9deb-4588-9ed2-41f75b8fb6d7"}],"pageUserGroups":[],"title":{"en":"Login to Sportfolio"},"meta":{"desc":{"en":"Login page with dark theme form, social login, and authentication features."},"keywords":{"en":"login, authentication, sportfolio"},"socialDesc":{"en":"Access your Sportfolio account securely."},"socialTitle":{"en":"Login to Sportfolio"}},"metaImage":""}],"plugins":[{"id":"f5856798-485d-47be-b433-d43d771c64e1","name":"Xano Auth","namespace":"xanoAuth"},{"id":"2bd1c688-31c5-443e-ae25-59aa5b6431fb","name":"REST API","namespace":"restApi"},{"id":"cd33cf33-e29f-4e8c-ac26-b997fe507ce7","name":"Xano","namespace":"xano"}]};
// eslint-disable-next-line no-undef
window.wwg_cacheVersion = 74;
// eslint-disable-next-line no-undef
window.wwg_pluginsSettings = pluginsSettings;
// eslint-disable-next-line no-undef
window.wwg_disableManifest = false;

const defaultLang = window.wwg_designInfo.langs.find(({ default: isDefault }) => isDefault) || {};

const registerRoute = (page, lang, forcedPath) => {
    const langSlug = !lang.default || lang.isDefaultPath ? `/${lang.lang}` : '';
    let path =
        forcedPath ||
        (page.id === window.wwg_designInfo.homePageId ? '/' : `/${page.paths[lang.lang] || page.paths.default}`);

    //Replace params
    path = path.replace(/{{([\w]+)\|([^/]+)?}}/g, ':$1');

    routes.push({
        path: langSlug + path,
        component: wwPage,
        name: `page-${page.id}-${lang.lang}`,
        meta: {
            pageId: page.id,
            lang,
            isPrivate: !!page.pageUserGroups?.length,
        },
        async beforeEnter(to, from) {
            if (to.name === from.name) return;
            //Set page lang
            wwLib.wwLang.defaultLang = defaultLang.lang;
            wwLib.$store.dispatch('front/setLang', lang.lang);

            //Init plugins
            await initializePlugins();

            //Check if private page
            if (page.pageUserGroups?.length) {
                // cancel navigation if no plugin
                if (!wwLib.wwAuth.plugin) {
                    return false;
                }

                await wwLib.wwAuth.init();

                // Redirect to not sign in page if not logged
                if (!wwLib.wwAuth.getIsAuthenticated()) {
                    window.location.href = `${wwLib.wwPageHelper.getPagePath(
                        wwLib.wwAuth.getUnauthenticatedPageId()
                    )}?_source=${to.path}`;

                    return null;
                }

                //Check roles are required
                if (
                    page.pageUserGroups.length > 1 &&
                    !wwLib.wwAuth.matchUserGroups(page.pageUserGroups.map(({ userGroup }) => userGroup))
                ) {
                    window.location.href = `${wwLib.wwPageHelper.getPagePath(
                        wwLib.wwAuth.getUnauthorizedPageId()
                    )}?_source=${to.path}`;

                    return null;
                }
            }

            try {
                await import(`@/pages/${page.id.split('_')[0]}.js`);
                await wwLib.wwWebsiteData.fetchPage(page.id);

                //Scroll to section or on top after page change
                if (to.hash) {
                    const targetElement = document.getElementById(to.hash.replace('#', ''));
                    if (targetElement) targetElement.scrollIntoView();
                } else {
                    document.body.scrollTop = document.documentElement.scrollTop = 0;
                }

                return;
            } catch (err) {
                wwLib.$store.dispatch('front/showPageLoadProgress', false);

                if (err.redirectUrl) {
                    return { path: err.redirectUrl || '404' };
                } else {
                    //Any other error: go to target page using window.location
                    window.location = to.fullPath;
                }
            }
        },
    });
};

for (const page of window.wwg_designInfo.pages) {
    for (const lang of window.wwg_designInfo.langs) {
        if (!page.langs.includes(lang.lang)) continue;
        registerRoute(page, lang);
    }
}

const page404 = window.wwg_designInfo.pages.find(page => page.paths.default === '404');
if (page404) {
    for (const lang of window.wwg_designInfo.langs) {
        // Create routes /:lang/:pathMatch(.*)* etc for all langs of the 404 page
        if (!page404.langs.includes(lang.lang)) continue;
        registerRoute(
            page404,
            {
                default: false,
                lang: lang.lang,
            },
            '/:pathMatch(.*)*'
        );
    }
    // Create route /:pathMatch(.*)* using default project lang
    registerRoute(page404, { default: true, isDefaultPath: false, lang: defaultLang.lang }, '/:pathMatch(.*)*');
} else {
    routes.push({
        path: '/:pathMatch(.*)*',
        async beforeEnter() {
            window.location.href = '/404';
        },
    });
}

let routerOptions = {};

const isProd =
    !window.location.host.includes(
        // TODO: add staging2 ?
        '-staging.' + (process.env.WW_ENV === 'staging' ? import.meta.env.VITE_APP_PREVIEW_URL : '')
    ) && !window.location.host.includes(import.meta.env.VITE_APP_PREVIEW_URL);

if (isProd && window.wwg_designInfo.baseTag?.href) {
    let baseTag = window.wwg_designInfo.baseTag.href;
    if (!baseTag.startsWith('/')) {
        baseTag = '/' + baseTag;
    }
    if (!baseTag.endsWith('/')) {
        baseTag += '/';
    }

    routerOptions = {
        base: baseTag,
        history: createWebHistory(baseTag),
        routes,
    };
} else {
    routerOptions = {
        history: createWebHistory(),
        routes,
    };
}

router = createRouter({
    ...routerOptions,
    scrollBehavior,
});

//Trigger on page unload
let isFirstNavigation = true;
router.beforeEach(async (to, from) => {
    if (to.name === from.name) return;
    if (!isFirstNavigation) await onPageUnload();
    isFirstNavigation = false;
    wwLib.globalVariables._navigationId++;
    return;
});

//Init page
router.afterEach((to, from, failure) => {
    wwLib.$store.dispatch('front/showPageLoadProgress', false);
    let fromPath = from.path;
    let toPath = to.path;
    if (!fromPath.endsWith('/')) fromPath = fromPath + '/';
    if (!toPath.endsWith('/')) toPath = toPath + '/';
    if (failure || (from.name && toPath === fromPath)) return;
    initializeData(to);
});
/* wwFront:end */

export default router;
