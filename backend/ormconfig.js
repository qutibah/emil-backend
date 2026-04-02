const isCompiled = __dirname.includes('dist');

module.exports = {
    type: 'sqlite',
    database: 'data.db',
    entities: isCompiled ? ['dist/**/*.entity.js'] : ['src/**/*.entity.ts'],
    synchronize: true,
};
