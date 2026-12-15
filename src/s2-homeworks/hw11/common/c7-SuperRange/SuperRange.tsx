import React from 'react'
import {Slider, SliderProps} from '@mui/material'

const SuperRange: React.FC<SliderProps> = (props) => {
    return (
        <Slider
            sx={{ // стили для слайдера // пишет студент
                width: '147px',
                height: '4px',
                marginRight: '20px',
                color: "#52c41a", // зелёный для track и thumb (цвет по умолчанию)

                "& .MuiSlider-rail": {
                    backgroundColor: "#8c8c8c",
                    opacity: 1,
                },

                "& .MuiSlider-track": {
                    backgroundColor: "#52c41a",
                    border: "none",
                },

                "& .MuiSlider-thumb": {
                    width: 20,
                    height: 20,
                    backgroundColor: "#fff",
                    border: "2px solid #52c41a",
                    boxShadow: "none",
                    "&::before": {
                        // зелёная точка внутри
                        content: '""',
                        position: "absolute",
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: "#52c41a",
                        transform: "translate(-50%, -50%)",
                        top: "50%",
                        left: "50%",
                    },
                    "&:hover, &.Mui-focusVisible": {
                        boxShadow: "0 0 0 8px rgba(82, 196, 26, 0.16)",
                    },
                    "&.Mui-active": {
                        boxShadow: "0 0 0 12px rgba(82, 196, 26, 0.16)",
                    },
                },

            }}
            {...props} // отдаём слайдеру пропсы если они есть (value например там внутри)
        />
    )
}

export default SuperRange
