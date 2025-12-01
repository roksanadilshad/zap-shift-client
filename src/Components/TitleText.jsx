import React from 'react';

const TitleText = ({text, titleClass ="", className = '', description, descriptionClass = "", center = false}) => {
    return (
        <div className={`pb-8 space-y-2 ${center ? "text-center" : "text-left"} ${className}`}>
            <h1 className={`text-2xl md:text-4xl font-extrabold tracking-wide  text-secondery pb-2 ${titleClass}`}>{text}</h1>

            <p className={`text-base md:text-lg text-accent leading-relaxed pb-2 ${descriptionClass}`}>
                {description}
            </p>
        </div>
    );
};

export default TitleText;