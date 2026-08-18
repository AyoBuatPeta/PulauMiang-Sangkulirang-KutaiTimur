var wms_layers = [];


        var lyr_Hybrid_0 = new ol.layer.Tile({
            'title': 'Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_WorldImagery_1 = new ol.layer.Tile({
            'title': 'World Imagery',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_OpenStreetMap_2 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelite_3 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_BatasDesa_4 = new ol.format.GeoJSON();
var features_BatasDesa_4 = format_BatasDesa_4.readFeatures(json_BatasDesa_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDesa_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_4.addFeatures(features_BatasDesa_4);
var lyr_BatasDesa_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_4, 
                style: style_BatasDesa_4,
                popuplayertitle: 'Batas Desa',
                interactive: true,
                title: '<img src="styles/legend/BatasDesa_4.png" /> Batas Desa'
            });
var format_BatasKecamatan_5 = new ol.format.GeoJSON();
var features_BatasKecamatan_5 = format_BatasKecamatan_5.readFeatures(json_BatasKecamatan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_5.addFeatures(features_BatasKecamatan_5);
var lyr_BatasKecamatan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_5, 
                style: style_BatasKecamatan_5,
                popuplayertitle: 'Batas Kecamatan',
                interactive: false,
                title: '<img src="styles/legend/BatasKecamatan_5.png" /> Batas Kecamatan'
            });
var format_BatasKabupaten_6 = new ol.format.GeoJSON();
var features_BatasKabupaten_6 = format_BatasKabupaten_6.readFeatures(json_BatasKabupaten_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKabupaten_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKabupaten_6.addFeatures(features_BatasKabupaten_6);
var lyr_BatasKabupaten_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKabupaten_6, 
                style: style_BatasKabupaten_6,
                popuplayertitle: 'Batas Kabupaten',
                interactive: false,
                title: '<img src="styles/legend/BatasKabupaten_6.png" /> Batas Kabupaten'
            });
var format_BatasProvinsi_7 = new ol.format.GeoJSON();
var features_BatasProvinsi_7 = format_BatasProvinsi_7.readFeatures(json_BatasProvinsi_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasProvinsi_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasProvinsi_7.addFeatures(features_BatasProvinsi_7);
var lyr_BatasProvinsi_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasProvinsi_7, 
                style: style_BatasProvinsi_7,
                popuplayertitle: 'Batas Provinsi',
                interactive: false,
                title: '<img src="styles/legend/BatasProvinsi_7.png" /> Batas Provinsi'
            });
var format_TitikPenting_8 = new ol.format.GeoJSON();
var features_TitikPenting_8 = format_TitikPenting_8.readFeatures(json_TitikPenting_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPenting_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPenting_8.addFeatures(features_TitikPenting_8);
var lyr_TitikPenting_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPenting_8, 
                style: style_TitikPenting_8,
                popuplayertitle: 'Titik Penting',
                interactive: true,
    title: 'Titik Penting<br />\
    <img src="styles/legend/TitikPenting_8_0.png" /> Dermaga Pulau Miang<br />\
    <img src="styles/legend/TitikPenting_8_1.png" /> Gusung Sapa\' Lege<br />\
    <img src="styles/legend/TitikPenting_8_2.png" /> Hilir Pulau Miang<br />\
    <img src="styles/legend/TitikPenting_8_3.png" /> Hutan Mangrove<br />\
    <img src="styles/legend/TitikPenting_8_4.png" /> Kantor Desa<br />\
    <img src="styles/legend/TitikPenting_8_5.png" /> Karang Mawar<br />\
    <img src="styles/legend/TitikPenting_8_6.png" /> Makam Pembuka<br />\
    <img src="styles/legend/TitikPenting_8_7.png" /> Patung Baca<br />\
    <img src="styles/legend/TitikPenting_8_8.png" /> Transplantasi Terumbu Karang<br />\
    <img src="styles/legend/TitikPenting_8_9.png" /> Tugu Batu<br />\
    <img src="styles/legend/TitikPenting_8_10.png" /> Tulisan Pulau Miang<br />' });
var format_TitikPenting_9 = new ol.format.GeoJSON();
var features_TitikPenting_9 = format_TitikPenting_9.readFeatures(json_TitikPenting_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPenting_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPenting_9.addFeatures(features_TitikPenting_9);
var lyr_TitikPenting_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPenting_9, 
                style: style_TitikPenting_9,
                popuplayertitle: 'Titik Penting',
                interactive: true,
    title: 'Titik Penting<br />\
    <img src="styles/legend/TitikPenting_9_0.png" /> Infrastruktur<br />\
    <img src="styles/legend/TitikPenting_9_1.png" /> Kesehatan<br />\
    <img src="styles/legend/TitikPenting_9_2.png" /> Masjid<br />\
    <img src="styles/legend/TitikPenting_9_3.png" /> Pendidikan<br />\
    <img src="styles/legend/TitikPenting_9_4.png" /> Penginapan<br />\
    <img src="styles/legend/TitikPenting_9_5.png" /> Sumur<br />\
    <img src="styles/legend/TitikPenting_9_6.png" /> Penginapan<br />' });

lyr_Hybrid_0.setVisible(true);lyr_WorldImagery_1.setVisible(true);lyr_OpenStreetMap_2.setVisible(true);lyr_GoogleSatelite_3.setVisible(true);lyr_BatasDesa_4.setVisible(true);lyr_BatasKecamatan_5.setVisible(true);lyr_BatasKabupaten_6.setVisible(true);lyr_BatasProvinsi_7.setVisible(true);lyr_TitikPenting_8.setVisible(true);lyr_TitikPenting_9.setVisible(true);
var layersList = [lyr_Hybrid_0,lyr_WorldImagery_1,lyr_OpenStreetMap_2,lyr_GoogleSatelite_3,lyr_BatasDesa_4,lyr_BatasKecamatan_5,lyr_BatasKabupaten_6,lyr_BatasProvinsi_7,lyr_TitikPenting_8,lyr_TitikPenting_9];
lyr_BatasDesa_4.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_BatasKecamatan_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_BatasKabupaten_6.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_BatasProvinsi_7.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_TitikPenting_8.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Foto': 'Foto', });
lyr_TitikPenting_9.set('fieldAliases', {'Nama Tempat': 'Nama Tempat', 'Kategori': 'Kategori', 'y': 'y', 'x': 'x', });
lyr_BatasDesa_4.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_BatasKecamatan_5.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_BatasKabupaten_6.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_BatasProvinsi_7.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_TitikPenting_8.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_TitikPenting_9.set('fieldImages', {'Nama Tempat': 'TextEdit', 'Kategori': 'TextEdit', 'y': 'TextEdit', 'x': 'TextEdit', });
lyr_BatasDesa_4.set('fieldLabels', {'fid': 'hidden field', 'NAMOBJ': 'hidden field', 'METADATA': 'hidden field', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'UUPP': 'hidden field', });
lyr_BatasKecamatan_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_BatasKabupaten_6.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_BatasProvinsi_7.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_TitikPenting_8.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_TitikPenting_9.set('fieldLabels', {'Nama Tempat': 'inline label - visible with data', 'Kategori': 'inline label - visible with data', 'y': 'hidden field', 'x': 'hidden field', });
lyr_TitikPenting_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});