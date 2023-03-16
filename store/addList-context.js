import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useState } from "react";

export const AddListConText = createContext({
    ids: [],
    addTolist: (id) => { },
    removeFromList: (id) => { },
    isInList: (id) => { },
});
function ListProvider({ children }) {
    const getData = async () => {
        try {
            const value = await AsyncStorage.getItem('ids')
            if (value !== null) {
                SetIDs(value);
            }
        } catch (e) {
            console.warn(e);
        }
    }
    const storeData = async (value) => {
        try {
            await AsyncStorage.setItem('ids', value)
        } catch (e) {
            console.warn(e);
        }
    }
    const [IDs, SetIDs] = useState([]);
    useEffect(() => {
        getData();
    }, [])
    function addToListHandler(id) {
        SetIDs((currentIDS) => [...currentIDS, id]);
        storeData(IDs+'');

    }
    function removeFromListHandler(id) {
        SetIDs((currentIDS) => currentIDS.filter((item) => item.id !== id));
        storeData(IDs.filter((item) => item !== id)+'');

    }
    function isInListHandler(id) {
        return IDs.some((item) => item.id === id);
    }
    const Context = {
        ids: IDs,
        isInList: isInListHandler,
        addTolist: addToListHandler,
        removeFromList: removeFromListHandler,
    }

    return <AddListConText.Provider value={Context}>{children}</AddListConText.Provider>
}
export default ListProvider;