#!/usr/bin/env node
const { Command } = require('commander');
const prompts = require('prompts');
const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');

const program = new Command();

// Your website URL where registry is hosted (use localhost for now)
const REGISTRY_URL = 'http://localhost:3000/registry';

program
    .name('universal-ui')
    .description('Universal UI - Add components to any framework')
    .version('1.0.0');

program
    .command('add [component]')
    .description('Add a component to your project')
    .action(async (componentName) => {
        // Ask for component name if not provided
        if (!componentName) {
            const response = await prompts({
                type: 'text',
                name: 'comp',
                message: 'Which component do you want? (e.g. button)'
            });
            componentName = response.comp;
        }

        // Ask for framework
        const framework = await prompts({
            type: 'select',
            name: 'value',
            message: 'Which framework are you using?',
            choices: [
                { title: 'React', value: 'react' },
                { title: 'Vue', value: 'vue' },
                { title: 'HTML', value: 'html' }
            ]
        });

        if (!framework.value) {
            console.log('❌ No framework selected. Exiting...');
            return;
        }

        console.log(`\n📦 Fetching ${componentName} for ${framework.value}...`);

        try {
            // In real life, fetch from URL. For testing, read local file.
            // const data = await fetch(`${REGISTRY_URL}/${componentName}-${framework.value}.json`).then(res => res.json());

            // SIMULATION FOR LOCAL TESTING:
            const registryPath = path.join(__dirname, '../../registry', `${componentName}-${framework.value}.json`);

            if (!fs.existsSync(registryPath)) {
                console.log(`❌ Component '${componentName}' not found for ${framework.value}`);
                return;
            }

            const data = JSON.parse(fs.readFileSync(registryPath, 'utf8'));

            // Create components directory if it doesn't exist
            const componentsDir = './components';
            if (!fs.existsSync(componentsDir)) {
                fs.mkdirSync(componentsDir, { recursive: true });
            }

            // Write the files
            data.files.forEach(file => {
                const filePath = path.join(componentsDir, file.name);
                fs.writeFileSync(filePath, file.content);
                console.log(`✅ Created ${filePath}`);
            });

            console.log(`\n🎉 Successfully added ${componentName} component!\n`);
        } catch (error) {
            console.error('❌ Error adding component:', error.message);
        }
    });

program.parse(process.argv);
