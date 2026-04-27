export const names = ['Braavos', 'Reverlands', 'Westerlands', 'Crownlands']

export const getRandomIndex = (bound: number) => {
    return Math.trunc(Math.random() * bound);
}

export const getBackName = (index: number) => ({name: names[index]})