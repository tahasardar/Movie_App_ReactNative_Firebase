import React from 'react'
import MovieItem from './MovieItem';
import { changeType, NavigateToMovie } from './Functions';

export default function HomeRenderItem({ item ,navigation}) {
        return (
            <MovieItem
                onPress={() => NavigateToMovie(item,navigation)}
                imgUrl={item.FilmImg}
                title={item.FilmName}
                year={item.Year}
                type={changeType(item.type)}
            />
        )
    
}