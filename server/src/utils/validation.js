export function isInformation(keys, complaint) {
    let count = 0
    let v = 0
    for (let key of keys) {
        for (let keyComplaint in complaint) {
            if (key.toLowerCase() === keyComplaint.toLowerCase()) {
                count++
                if (key !== keyComplaint) {
                    complaint[key] = complaint[keyComplaint]
                    delete complaint[keyComplaint]
                }
            }
        }
    }
    if (count === keys.length) {
        return true
    }
    return false
}

export function isTypes(objKeys, complaint) {
    let count = 0
    for (let key in objKeys) {
        if (typeof (objKeys[key]) === typeof (complaint[key])) {
            count++
        }
    }
    if (count === Object.keys(objKeys).length) {
        return true
    }
    return false
}

export function isValue(complaint){
    let bool = true
    const options = ["אוכל","ציוד","פקודות","אחר"]
    for(let o of options){
        if(complaint.category === o){
            bool = false
        }
    }
    if(bool){
        return {"false":"category not exist"}
    }
    if(complaint.message === ""){
        return {"false":"messages empty"}
    }
    return {"true":'"ok'}
}