import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import autoprefixer from 'autoprefixer';
import path from 'path';
import fs from 'fs';
import handlebars from 'handlebars';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

const pages = {"forgetpassword":{"outputDir":"./forgetpassword","lang":"en","title":"","cacheVersion":74,"meta":[{"name":"twitter:card","content":"summary"},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/forgetpassword/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/forgetpassword/"}]},"mining":{"outputDir":"./mining","lang":"en","title":"Player Mining","cacheVersion":74,"meta":[{"name":"title","content":"Player Mining"},{"name":"description","content":"Mining page with player selection, progress bar, shares count, and player stats."},{"name":"keywords","content":"mining, player shares, sportfolio"},{"itemprop":"name","content":"Player Mining"},{"itemprop":"description","content":"Mining page with player selection, progress bar, shares count, and player stats."},{"name":"twitter:card","content":"summary"},{"name":"twitter:title","content":"Player Mining"},{"name":"twitter:description","content":"Mine player shares and track progress."},{"property":"og:title","content":"Player Mining"},{"property":"og:description","content":"Mine player shares and track progress."},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/mining/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/mining/"}]},"index":{"outputDir":"./","lang":"en","title":"","cacheVersion":74,"meta":[{"name":"twitter:card","content":"summary"},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/"}]},"settings":{"outputDir":"./settings","lang":"en","title":"Settings","cacheVersion":74,"meta":[{"name":"title","content":"Settings"},{"name":"description","content":"Settings page with account info, notifications, privacy, payment, and support options."},{"name":"keywords","content":"settings, account, sportfolio"},{"itemprop":"name","content":"Settings"},{"itemprop":"description","content":"Settings page with account info, notifications, privacy, payment, and support options."},{"name":"twitter:card","content":"summary"},{"name":"twitter:title","content":"Settings"},{"name":"twitter:description","content":"Manage your Sportfolio account settings."},{"property":"og:title","content":"Settings"},{"property":"og:description","content":"Manage your Sportfolio account settings."},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/settings/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/settings/"}]},"signup":{"outputDir":"./signup","lang":"en","title":"Create Sportfolio Account","cacheVersion":74,"meta":[{"name":"title","content":"Create Sportfolio Account"},{"name":"description","content":"Multi-step signup form for new Sportfolio users with terms acceptance."},{"name":"keywords","content":"signup, registration, sportfolio"},{"itemprop":"name","content":"Create Sportfolio Account"},{"itemprop":"description","content":"Multi-step signup form for new Sportfolio users with terms acceptance."},{"name":"twitter:card","content":"summary"},{"name":"twitter:title","content":"Create Sportfolio Account"},{"name":"twitter:description","content":"Register to start trading sports shares."},{"property":"og:title","content":"Create Sportfolio Account"},{"property":"og:description","content":"Register to start trading sports shares."},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/signup/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/signup/"}]},"dashboard":{"outputDir":"./dashboard","lang":"en","title":"Sportfolio Dashboard","cacheVersion":74,"meta":[{"name":"title","content":"Sportfolio Dashboard"},{"name":"description","content":"User dashboard with mining status, portfolio summary, recent activity, and quick actions."},{"name":"keywords","content":"dashboard, mining, portfolio, sportfolio"},{"itemprop":"name","content":"Sportfolio Dashboard"},{"itemprop":"description","content":"User dashboard with mining status, portfolio summary, recent activity, and quick actions."},{"name":"twitter:card","content":"summary"},{"name":"twitter:title","content":"Sportfolio Dashboard"},{"name":"twitter:description","content":"Overview of your mining, portfolio, and recent activity."},{"property":"og:title","content":"Sportfolio Dashboard"},{"property":"og:description","content":"Overview of your mining, portfolio, and recent activity."},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/dashboard/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/dashboard/"}]},"profile":{"outputDir":"./profile","lang":"en","title":"User Profile","cacheVersion":74,"meta":[{"name":"title","content":"User Profile"},{"name":"description","content":"Profile page with avatar, stats, badges, rank, recent activity, and settings access."},{"name":"keywords","content":"profile, user, sportfolio"},{"itemprop":"name","content":"User Profile"},{"itemprop":"description","content":"Profile page with avatar, stats, badges, rank, recent activity, and settings access."},{"name":"twitter:card","content":"summary"},{"name":"twitter:title","content":"User Profile"},{"name":"twitter:description","content":"Manage your Sportfolio profile and view achievements."},{"property":"og:title","content":"User Profile"},{"property":"og:description","content":"Manage your Sportfolio profile and view achievements."},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/profile/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/profile/"}]},"contests":{"outputDir":"./contests","lang":"en","title":"Contests","cacheVersion":74,"meta":[{"name":"title","content":"Contests"},{"name":"description","content":"Contests page with available contests, entry interface, live leaderboards, prize info, and history."},{"name":"keywords","content":"contests, competitions, sportfolio"},{"itemprop":"name","content":"Contests"},{"itemprop":"description","content":"Contests page with available contests, entry interface, live leaderboards, prize info, and history."},{"name":"twitter:card","content":"summary"},{"name":"twitter:title","content":"Contests"},{"name":"twitter:description","content":"Compete in Sportfolio contests and check leaderboards."},{"property":"og:title","content":"Contests"},{"property":"og:description","content":"Compete in Sportfolio contests and check leaderboards."},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/contests/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/contests/"}]},"portfolio":{"outputDir":"./portfolio","lang":"en","title":"Portfolio","cacheVersion":74,"meta":[{"name":"title","content":"Portfolio"},{"name":"description","content":"Portfolio page showing holdings, performance metrics, transaction history, profit/loss, and asset allocation."},{"name":"keywords","content":"portfolio, holdings, sportfolio"},{"itemprop":"name","content":"Portfolio"},{"itemprop":"description","content":"Portfolio page showing holdings, performance metrics, transaction history, profit/loss, and asset allocation."},{"name":"twitter:card","content":"summary"},{"name":"twitter:title","content":"Portfolio"},{"name":"twitter:description","content":"View your player holdings and performance."},{"property":"og:title","content":"Portfolio"},{"property":"og:description","content":"View your player holdings and performance."},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/portfolio/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/portfolio/"}]},"marketplace":{"outputDir":"./marketplace","lang":"en","title":"Marketplace","cacheVersion":74,"meta":[{"name":"title","content":"Marketplace"},{"name":"description","content":"Marketplace page with player listings, search, price charts, buy/sell forms, and order book."},{"name":"keywords","content":"marketplace, trading, sportfolio"},{"itemprop":"name","content":"Marketplace"},{"itemprop":"description","content":"Marketplace page with player listings, search, price charts, buy/sell forms, and order book."},{"name":"twitter:card","content":"summary"},{"name":"twitter:title","content":"Marketplace"},{"name":"twitter:description","content":"Trade player shares in the marketplace."},{"property":"og:title","content":"Marketplace"},{"property":"og:description","content":"Trade player shares in the marketplace."},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/marketplace/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/marketplace/"}]},"login":{"outputDir":"./login","lang":"en","title":"Login to Sportfolio","cacheVersion":74,"meta":[{"name":"title","content":"Login to Sportfolio"},{"name":"description","content":"Login page with dark theme form, social login, and authentication features."},{"name":"keywords","content":"login, authentication, sportfolio"},{"itemprop":"name","content":"Login to Sportfolio"},{"itemprop":"description","content":"Login page with dark theme form, social login, and authentication features."},{"name":"twitter:card","content":"summary"},{"name":"twitter:title","content":"Login to Sportfolio"},{"name":"twitter:description","content":"Access your Sportfolio account securely."},{"property":"og:title","content":"Login to Sportfolio"},{"property":"og:description","content":"Access your Sportfolio account securely."},{"property":"og:type","content":"website"},{"name":"robots","content":"index, follow"}],"scripts":{"head":"\n","body":"\n"},"baseTag":{"href":"/","target":"_self"},"alternateLinks":[{"rel":"alternate","hreflang":"x-default","href":"https://www.sportfolio.market/login/"},{"rel":"alternate","hreflang":"en","href":"https://www.sportfolio.market/login/"}]}};

// Read the main HTML template
const template = fs.readFileSync(path.resolve(__dirname, 'template.html'), 'utf-8');
const compiledTemplate = handlebars.compile(template);

// Generate an HTML file for each page with its metadata
Object.values(pages).forEach(pageConfig => {
    // Compile the template with page metadata
    const html = compiledTemplate({
        title: pageConfig.title,
        lang: pageConfig.lang,
        meta: pageConfig.meta,
        scripts: {
            head: pageConfig.scripts.head,
            body: pageConfig.scripts.body,
        },
        alternateLinks: pageConfig.alternateLinks,
        cacheVersion: pageConfig.cacheVersion,
        baseTag: pageConfig.baseTag,
    });

    // Save output html for each page
    if (!fs.existsSync(pageConfig.outputDir)) {
        fs.mkdirSync(pageConfig.outputDir, { recursive: true });
    }
    fs.writeFileSync(`${pageConfig.outputDir}/index.html`, html);
});

const rollupOptionsInput = {};
for (const pageName in pages) {
    rollupOptionsInput[pageName] = path.resolve(__dirname, pages[pageName].outputDir, 'index.html');
}

export default defineConfig(() => {
    return {
        plugins: [nodePolyfills({ include: ['events', 'stream', 'string_decoder'] }), vue()],
        base: "/",
        resolve: {
            alias: {
                '@': path.resolve(__dirname, './src'),
            },
        },
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern-compiler',
                },
            },
            postcss: {
                plugins: [autoprefixer],
            },
        },
        build: {
            chunkSizeWarningLimit: 10000,
            rollupOptions: {
                input: rollupOptionsInput,
                onwarn: (entry, next) => {
                    if (entry.loc?.file && /js$/.test(entry.loc.file) && /Use of eval in/.test(entry.message)) return;
                    return next(entry);
                },
                maxParallelFileOps: 900,
            },
        },
        logLevel: 'warn',
    };
});
