export default {
    transform: {
        "^.+\\.(ts|tsx)$": "babel-jest",
    },
    testEnvironment: "node",
    moduleFileExtensions: [ "ts", "tsx", "js", "jsx", "json", "node" ],
    roots: [ "<rootDir>/src", "<rootDir>/test" ],
    moduleNameMapper: {
        "^(\\.{1,2}/.*)\\.js$": "$1",
    },
};
