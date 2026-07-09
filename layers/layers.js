var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Curvadenivel10m_1 = new ol.format.GeoJSON();
var features_Curvadenivel10m_1 = format_Curvadenivel10m_1.readFeatures(json_Curvadenivel10m_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Curvadenivel10m_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Curvadenivel10m_1.addFeatures(features_Curvadenivel10m_1);
var lyr_Curvadenivel10m_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Curvadenivel10m_1, 
                style: style_Curvadenivel10m_1,
                popuplayertitle: 'Curva de nivel (10 m)',
                interactive: false,
                title: '<img src="styles/legend/Curvadenivel10m_1.png" /> Curva de nivel (10 m)'
            });
var format_Colector_2 = new ol.format.GeoJSON();
var features_Colector_2 = format_Colector_2.readFeatures(json_Colector_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Colector_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Colector_2.addFeatures(features_Colector_2);
var lyr_Colector_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Colector_2, 
                style: style_Colector_2,
                popuplayertitle: 'Colector',
                interactive: false,
                title: '<img src="styles/legend/Colector_2.png" /> Colector'
            });
var format_Direccindeflujo_3 = new ol.format.GeoJSON();
var features_Direccindeflujo_3 = format_Direccindeflujo_3.readFeatures(json_Direccindeflujo_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Direccindeflujo_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Direccindeflujo_3.addFeatures(features_Direccindeflujo_3);
var lyr_Direccindeflujo_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Direccindeflujo_3, 
                style: style_Direccindeflujo_3,
                popuplayertitle: 'Dirección de flujo',
                interactive: false,
                title: '<img src="styles/legend/Direccindeflujo_3.png" /> Dirección de flujo'
            });
var format_Cmara_4 = new ol.format.GeoJSON();
var features_Cmara_4 = format_Cmara_4.readFeatures(json_Cmara_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cmara_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cmara_4.addFeatures(features_Cmara_4);
var lyr_Cmara_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cmara_4, 
                style: style_Cmara_4,
                popuplayertitle: 'Cámara',
                interactive: true,
                title: '<img src="styles/legend/Cmara_4.png" /> Cámara'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_Curvadenivel10m_1.setVisible(false);lyr_Colector_2.setVisible(true);lyr_Direccindeflujo_3.setVisible(true);lyr_Cmara_4.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_Curvadenivel10m_1,lyr_Colector_2,lyr_Direccindeflujo_3,lyr_Cmara_4];
lyr_Curvadenivel10m_1.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Description': 'Description', });
lyr_Colector_2.set('fieldAliases', {'fid': 'fid', 'DENOMINACION': 'DENOMINACION', 'ESTADO': 'ESTADO', 'LONGITUD (m)': 'LONGITUD (m)', });
lyr_Direccindeflujo_3.set('fieldAliases', {'fid': 'fid', 'TIPO': 'TIPO', });
lyr_Cmara_4.set('fieldAliases', {'fid': 'fid', 'DENOMINACION': 'DENOMINACION', 'x': 'x', 'y': 'y', 'PROFUNDIDAD (m)': 'PROFUNDIDAD (m)', 'ESCALINES': 'ESCALINES', 'FOTOGRAFIA PANORAMICA': 'FOTOGRAFIA PANORAMICA', 'FOTOGRAFIA INTERIOR': 'FOTOGRAFIA INTERIOR', 'ESTADO': 'ESTADO', 'OBSERVACION': 'OBSERVACION', 'ESTADO_INTERIOR': 'ESTADO INTERIOR A LA ÚLTIMA INSPECCIÓN', 'ULTIMA_INSPECCION': 'FECHA ÚLTIMA INSPECCIÓN', 'FOTOGRAFIA_PREVIA_LIMPIEZA': 'FOTOGRAFIA_PREVIA_LIMPIEZA', });
lyr_Curvadenivel10m_1.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'Description': 'TextEdit', });
lyr_Colector_2.set('fieldImages', {'fid': 'TextEdit', 'DENOMINACION': 'TextEdit', 'ESTADO': 'TextEdit', 'LONGITUD (m)': '', });
lyr_Direccindeflujo_3.set('fieldImages', {'fid': 'TextEdit', 'TIPO': 'TextEdit', });
lyr_Cmara_4.set('fieldImages', {'fid': 'TextEdit', 'DENOMINACION': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'PROFUNDIDAD (m)': 'TextEdit', 'ESCALINES': 'TextEdit', 'FOTOGRAFIA PANORAMICA': 'ExternalResource', 'FOTOGRAFIA INTERIOR': 'ExternalResource', 'ESTADO': 'TextEdit', 'OBSERVACION': 'TextEdit', 'ESTADO_INTERIOR': 'TextEdit', 'ULTIMA_INSPECCION': 'TextEdit', 'FOTOGRAFIA_PREVIA_LIMPIEZA': 'ExternalResource', });
lyr_Curvadenivel10m_1.set('fieldLabels', {'fid': 'inline label - visible with data', 'Name': 'inline label - visible with data', 'Description': 'inline label - visible with data', });
lyr_Colector_2.set('fieldLabels', {'fid': 'inline label - always visible', 'DENOMINACION': 'inline label - visible with data', 'ESTADO': 'hidden field', 'LONGITUD (m)': 'inline label - visible with data', });
lyr_Direccindeflujo_3.set('fieldLabels', {'fid': 'inline label - visible with data', 'TIPO': 'inline label - visible with data', });
lyr_Cmara_4.set('fieldLabels', {'fid': 'hidden field', 'DENOMINACION': 'inline label - visible with data', 'x': 'inline label - visible with data', 'y': 'inline label - visible with data', 'PROFUNDIDAD (m)': 'inline label - visible with data', 'ESCALINES': 'inline label - visible with data', 'FOTOGRAFIA PANORAMICA': 'inline label - visible with data', 'FOTOGRAFIA INTERIOR': 'inline label - visible with data', 'ESTADO': 'hidden field', 'OBSERVACION': 'hidden field', 'ESTADO_INTERIOR': 'hidden field', 'ULTIMA_INSPECCION': 'inline label - visible with data', 'FOTOGRAFIA_PREVIA_LIMPIEZA': 'hidden field', });
lyr_Cmara_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});