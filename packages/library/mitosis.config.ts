import { MitosisConfig } from '@builder.io/mitosis';

const config: MitosisConfig = {
    targets: ['react', 'vue', 'html'],
    files: 'src/**/*.lite.tsx',
    dest: 'output',
    options: {
        react: {
            typescript: true,
            stylesType: 'styled-components',
        },
        vue: {
            typescript: true,
            cssNamespace: () => '',
        },
        html: {
            typescript: false,
        },
    },
};

export default config;
