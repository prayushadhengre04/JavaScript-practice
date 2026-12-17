function isPalindrome(str) {
    let rev = str.split("").reverse().join("");
    console.log(`str: ${str}     rev: ${rev}`)
    if(str === rev)
        return true;
    return false;
}

console.log(isPalindrome("eye"));
