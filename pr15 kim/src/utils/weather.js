import codes from '../../data/weather_codes.json' with { type: 'json' };export function weatherLabel(code){return codes[String(code)]??{text:'Неизвестная погода',icon:'？'}}export function validWeather(data){return Boolean(data?.current&&Number.isFinite(data.current.temperature_2m)&&Array.isArray(data?.daily?.time)&&Array.isArray(data?.daily?.weather_code))}

