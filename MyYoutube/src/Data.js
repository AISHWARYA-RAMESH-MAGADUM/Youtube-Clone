export const API_KEY = 'AIzaSyBDyvRpYVAu_G8b4w97xecjJJRenHDMIN4';

export const value_convertor = (value) => {
    if (value >= 1000000000) {
        return Math.floor(value / 1000000000).toFixed(1) + 'B';
    }
    else if (value >= 1000000) {
        return Math.floor(value / 1000000).toFixed(1) + 'M';
    }   
    else if (value >= 1000) {
        return (value / 1000).toFixed(1) + 'K';
    }
    else {
        return value;
    }
};
