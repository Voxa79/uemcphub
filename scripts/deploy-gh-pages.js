const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Deploying to GitHub Pages...');

try {
  // Build all servers
  console.log('Building all servers...');
  execSync('npm run build:all', { stdio: 'inherit' });
  
  // Switch to gh-pages branch
  console.log('Switching to gh-pages branch...');
  execSync('git checkout gh-pages', { stdio: 'inherit' });
  
  // Copy the index.html file to the root
  console.log('Copying index.html...');
  execSync('cp index.html ../index.html.bak', { stdio: 'inherit' });
  
  // Commit the changes
  console.log('Committing changes...');
  execSync('git add index.html', { stdio: 'inherit' });
  execSync('git commit -m "Update GitHub Pages"', { stdio: 'inherit' });
  
  // Push to GitHub
  console.log('Pushing to GitHub...');
  execSync('git push origin gh-pages', { stdio: 'inherit' });
  
  // Switch back to master branch
  console.log('Switching back to master branch...');
  execSync('git checkout master', { stdio: 'inherit' });
  
  console.log('Deployment to GitHub Pages completed successfully!');
  console.log('Your site will be available at: https://[username].github.io/EUMCPHUB/');
  
} catch (error) {
  console.error('Deployment failed:', error.message);
  process.exit(1);
}