import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useEffect, useState } from "react";

export const AddListConText = createContext({
    ids: [],
    addTolist: (id) => { },
    removeFromList: (id) => { },
    isInList: (id) => { },
});
function ListProvider({ children }) {
    const [IDs, SetIDs] = useState([]);
    const storeData = async (value) => {
        try {
            await AsyncStorage.setItem('ID_Movie', JSON.stringify(value))
        } catch (e) {
            console.warn(e);
        }
    }
    const getData = async () => {
        try {
            const value = await AsyncStorage.getItem('ID_Movie')
            if (value !== null) {
                SetIDs(JSON.parse(value))
                // console.log(JSON.parse(value));
                // console.log(JSON.parse(value));
            }else{
                SetIDs([]);
            }
        } catch (e) {
            console.warn(e);
        }
    }
    useEffect(() => {
        getData();
    }, [])
    useEffect(() => {
        storeData(IDs);
    }, [addToListHandler, removeFromListHandler])

    function addToListHandler(id) {
        SetIDs((currentIDS) => [...currentIDS, id]);
    }
    function removeFromListHandler(id) {
        SetIDs((currentIDS) => currentIDS.filter((item) => item.id !== id));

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