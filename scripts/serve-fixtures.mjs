import { createServer } from 'node:http';

const pages = {
  'getting-started': { title: 'Getting started', description: 'Learn the basics of our sample service.', section: 'Start here', link: 'View the guide', image: 'A notebook on a desk' },
  'team-workspace': { title: 'Team workspace', description: 'A shared space for your team.', section: 'Work together', link: 'Explore workspaces', image: 'People collaborating' },
  'project-planning': { title: 'Project planning', description: 'Keep your plans organized.', section: 'Plan your work', link: 'See planning tips', image: 'A project plan' },
  'help-center': { title: 'Help center', description: 'Find answers to common questions.', section: 'How can we help?', link: 'Browse help topics', image: 'A question mark' },
  'release-notes': { title: 'Release notes', description: 'Read about recent improvements.', section: 'Latest updates', link: 'Read the updates', image: 'A release announcement' },
};

const server = createServer((request, response) => {
  const url = new URL(request.url ?? '/', 'http://127.0.0.1:4173');
  if (url.pathname === '/health') {
    response.writeHead(200, { 'content-type': 'text/plain' }).end('ok');
    return;
  }
  const match = /^\/(production|preview)\/([a-z-]+)$/.exec(url.pathname);
  const page = match && pages[match[2]];
  if (!page) {
    response.writeHead(404, { 'content-type': 'text/plain' }).end('Not found');
    return;
  }

  const section = match[1] === 'preview' && match[2] === 'release-notes' ? 'Recent updates' : page.section;
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${page.title}</title>
<meta name="description" content="${page.description}">
<style>body{font-family:Arial,sans-serif;margin:0;color:#1b3325;background:#f4f7ef}header,main{padding:24px 8%}header{background:#1b3325;color:white}main{max-width:800px}h1{font-size:42px}p{line-height:1.6}a{color:#295d39}img{display:block;width:100%;height:100px;background:#dce9d5}</style>
</head><body><header>Sample website</header><main><h1>${page.title}</h1>
<p>${page.description}</p><img alt="${page.image}" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=">
<h2>${section}</h2><p>Example content for a fictional website.</p><a href="/learn-more">${page.link}</a>
</main></body></html>`);
});

server.listen(4173, '127.0.0.1', () => console.log('Sample pages available at http://127.0.0.1:4173'));
