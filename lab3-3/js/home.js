/* Applied Lab 3-3: Create GitHub repository links here. */
function buildRepositoryLinks() {
    const yourUserName = window.location.hostname;
    const pathSegments = window.location.pathname.split('/').filter(Boolean);
    const repoName = pathSegments[0];


    const placeholders = document.querySelectorAll('[data-repo-folder]');
    placeholders.forEach((placeholder) => {
    const folderName = placeholder.getAttribute('data-repo-folder');
    
    const link = document.createElement('a');
    link.href = `https://github.com/${yourUserName}/${repoName}/tree/main/${folderName}/`;
    link.textContent = placeholder.textContent || folderName;  

    placeholder.replaceWith(link);
    });
}

document.addEventListener('DOMContentLoaded', buildRepositoryLinks);