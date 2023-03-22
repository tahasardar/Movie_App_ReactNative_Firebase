import * as Net from 'expo-network';
import { useEffect } from 'react';
import { Alert } from 'react-native';
import { firebase } from '../Firebase';
export function NavigateToMovie(datas, navigation) {
    navigation.navigate('Movie', {
        username: datas.BY,
        index: datas.index,
        id: datas.id,
        title: datas.FilmName,
        url: datas.VideoUrl,
        imgUrl: datas.Img,
        type: datas.type,
        img2: datas.FilmImg,
        year: datas.Year,
        lable: datas.Lable,
        desc: datas.desc,
        isSeries: datas.IsSeries,
        series: datas.series,
        Txt: datas.txt,
    });
}
export function DataFilters(datas, labels) {
    const newData = datas.filter(function (item) {
        const itemData = item.Lable
            ? item.Lable.toUpperCase()
            : "".toUpperCase();
        const textData = labels.toUpperCase();

        return itemData.indexOf(textData) > -1;
    });

    return newData;
};
export function DataFiltersByLan(datas, labels) {
    const newData = datas.filter(function (item) {
        const itemData = item.type
            ? item.type.toUpperCase()
            : "".toUpperCase();
        const textData = labels.toUpperCase();

        return itemData.indexOf(textData) > -1;
    });

    return newData;
};
export function changeType(item) {
    switch (item) {
        case 'TS-sorani':
            item = 'ژێرنڤیس سۆرانی'
            break;
        case 'Badini':
            item = 'بادینی';
            break;
        case 'Sorani':
            item = 'سۆرانی';
            break;
        case 'TS-badini':
            item = 'ژێرنڤیس بادینی';
            break;
        case 'Normal':
            item = 'ئوریجنال';
            break;

    }

    return item;
}
export function isNetConnect() {
    if (Net.NetworkStateType.CELLULAR || Net.NetworkStateType.WIFI) {
        return true;
    } else {
        return false;
    }
}
export function fetchData(isRefresh, setData, setFirstData, setIsRefresh) {
    useEffect(() => {
        if (isNetConnect()) {
            firebase.database().ref('movies').once('value').then((snapshot) => {
                const item = snapshot.val();
                const datas = Object.keys(item).map((key, index) => ({
                    id: key,
                    index: "-" + index.toString(),
                    ...item[key]
                }));

                if (isRefresh) {
                    setData(datas);
                    const random = Math.floor(Math.random() * (datas.length - 0) + 0);
                    setFirstData(datas[random]);
                }

            }).finally((e) => {
                setIsRefresh(false);

                firebase.database().ref('movies').off();
            }).catch((e) => {
                Alert.alert("Error", e, [{ 'text': "ok" }, { "text": "cancel" }])
            });
        } else {
            setIsRefresh(false);
            alert('No Internet');
        }
    }, [isRefresh]);

}
export function AddListHandler(id, isIn, AddItem, removeItem) {
    if (isIn) {
        removeItem(id)
    } else {
        AddItem({ id: id })

    }
}
export const langauge = [
    {
        name: "هەمی",
        value: "",
    },
    {
        name: "بادینی",
        value: "Badini",
    },
    {
        name: "ژێرنڤیس بادینی",
        value: "TS-badini",
    },
    {
        name: "سۆرانی",
        value: "Sorani",
    },
    {
        name: "ژێرنڤیس سۆرانی",
        value: "TS-sorani",
    },
]
export const labels = [
    {
        name: "هەمی",
        value: "",

    },
    {
        name: "زنجیرە",
        value: "TV-show",
    },
    {
        name: "ئەکشن",
        value: "Action",
    },
    {
        name: "رومانسی",
        value: "Romance",
    },
    {
        name: "کومێدی",
        value: "Comedy",
    },
    {
        name: "كارتوون",
        value: "Cartoon",
    },
    {
        name: "ترسناک",
        value: "Horror",
    },
    {
        name: "تورکی",
        value: "Turkish",
    },
    {
        name: "هولیود",
        value: "Hollywood",
    },
    {
        name: "بولیود",
        value: "Bollywood",
    },
]
export const searchFilterByLable = (text, setFilteredDataSource, setIsVisible, data) => {
    if (text) {
        setFilteredDataSource(DataFilters(data, text));
        setIsVisible(false);
    } else {
        setFilteredDataSource(data);
        setIsVisible(false);
    }
};
export const searchFilterByLanguage = (text, setFilteredDataSource, setLan, data) => {
    if (text) {
        setFilteredDataSource(DataFiltersByLan(data, text));
        setLan(false);
    } else {
        setFilteredDataSource(data);
        setLan(false);
    }
};
export function changeLable(label) {
    switch (label) {
        case "Action":
            label = "ئەکشن";
            break;
        case "Comedy":
            label = "کومێدی";
            break;
        case "Turkish":
            label = "تورکی";
            break;
        case "Cartoon":
            label = "کارتوون";
            break;
        case "Horror":
            label = "ترسناک";
            break;
        case "Romance":
            label = "رومانسی";
            break;
        case "Hollywood":
            label = "هولیود";
            break;
        case "Bollywood":
            label = "بولیود";
            break;
        case "TV-show":
            label = "زنجیرە";
            break;
    }
    return label;
}
export const searchFilterFunction = (text, masterDataSource, setFilteredDataSource, setSearch) => {
    if (text) {
        const newData = masterDataSource.filter(function (item) {
            const itemData = item.FilmName
                ? item.FilmName.toUpperCase()
                : "".toUpperCase();
            const textData = text.toUpperCase();

            return itemData.indexOf(textData) > -1;
        });
        setFilteredDataSource(newData);
    } else {
        setSearch('');
        setFilteredDataSource(masterDataSource);
    }
};
export function changeTxt(txt) {
    switch (txt) {
        case "TV-show":
            txt = "زنجیرە";
            break;
        case "Parts":
            txt = "پارت";
            break;
        case "Server":
            txt = "سێرڤەر";
            break;
        case "final" || "Final":
            txt = "دوماهیک";
            break;
    }
    return txt;
}
export function changeName(name) {
    let _name = '';
    if (name.includes('episode')) {
        _name = name.replace('episode', 'خەلەکا');
    } else if (name.includes('final')) {
        _name = name.replace('final', 'دوماهیک');

    }
    else if (name.includes('part')) {
        _name = name.replace('part', 'پارت');
    }
    if (name.includes('server')) {
        _name = name.replace('server', 'سێرڤەر');
    }
    return _name;
}
export function changeQuality(name) {
    let id = '';
    switch (name) {
        case "mobile":
            id = '144p';
            break;
        case "lowest":
            id = '240p';
            break;
        case "low":
            id = '360p';
            break;
        case "sd":
            id = '480p';
            break;
        case "hd":
            id = '720p';
            break;
        case "full":
            id = '1080p';
            break;
        case "quad":
            id = '2k';
            break;
        case "ultra":
            id = '4k';
            break;
    }
    return id;
}