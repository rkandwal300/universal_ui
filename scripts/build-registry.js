const fs = require('fs');
const path = require('path');

const frameworks = ['react', 'vue', 'html'];
const outputDir = path.join(__dirname, '../registry');

// Ensure registry folder exists
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir);

frameworks.forEach(framework => {
    const sourceDir = path.join(__dirname, `../packages/library/output/${framework}/src/components`);

    // Check if source directory exists
    if (!fs.existsSync(sourceDir)) {
        console.warn(`⚠️  Source directory not found: ${sourceDir}`);
        return;
    }

    const files = fs.readdirSync(sourceDir);

    files.forEach(file => {
        const content = fs.readFileSync(path.join(sourceDir, file), 'utf8');
        const componentName = file.split('.')[0].toLowerCase();

        // Create the JSON payload
        const payload = {
            name: componentName,
            framework: framework,
            files: [
                {
                    name: file,
                    content: content
                }
            ]
        };

        // Save to registry folder (e.g., registry/button-react.json)
        const fileName = `${componentName}-${framework}.json`;
        fs.writeFileSync(path.join(outputDir, fileName), JSON.stringify(payload, null, 2));
        console.log(`✅ Packed ${fileName}`);
    });
});

console.log('\n🎉 Registry build complete!');
