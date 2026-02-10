import StorageUtils from '../../../utilities/StorageUtils';

class UtmParamsUtils {

    static updateUtmParams = (sampleUrl) => {
        if (sampleUrl) {
            let newUtmParams = Singleton.getInstance().updatedUtmParams;
            sampleUrl = newUtmParams ? sampleUrl.split('?')[0] + newUtmParams : sampleUrl
            return sampleUrl
        }
        return sampleUrl
    }
}


var Singleton = (function () {
    var instance;
    function createInstance() {
        var object = new UtmParamsUtils()
        if (typeof window !== 'undefined') {
            object.updatedUtmParams = StorageUtils.getDataFromStorage('utmParams')
        }
        return object;
    }

    return {
        getInstance: function () {
            if (!instance || (instance && !instance.updatedUtmParams)) {
                instance = createInstance();
            }

            return instance;
        }
    };
})();

export default UtmParamsUtils;