import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Clock,
  Cog,
  Compass,
  Lightbulb,
  Megaphone,
  Package,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import kerajinanCover from '../../assets/images/pkwu_kerajinan_budaya_1798636732986.jpg';
import rekayasaCover from '../../assets/images/pkwu_rekayasa_logistik_1798636733295.jpg';
import budidayaCover from '../../assets/images/pkwu_budidaya_pangan_1798636734114.jpg';
import pengolahanCover from '../../assets/images/pkwu_pengolahan_nabati_1798636733945.jpg';
import kerajinanGenapCover from '../../assets/images/pkwu_genap_kerajinan_objek_1798637428279.jpg';
import rekayasaGenapCover from '../../assets/images/pkwu_genap_rekayasa_grafika_1798637428136.jpg';
import budidayaGenapCover from '../../assets/images/pkwu_genap_budidaya_hias_1798637427892.jpg';
import pengolahanGenapCover from '../../assets/images/pkwu_genap_pengolahan_hewani_1798637429198.jpg';
import kerajinanXiGanjilCover from '../../assets/images/pkwu_xi_ganjil_kerajinan_limbah_1798638086232.jpg';
import rekayasaXiGanjilCover from '../../assets/images/pkwu_xi_ganjil_rekayasa_teknik_1798638087722.jpg';
import budidayaXiGanjilCover from '../../assets/images/pkwu_xi_ganjil_budidaya_ikan_1798638088103.jpg';
import pengolahanXiGanjilCover from '../../assets/images/pkwu_xi_ganjil_pengolahan_daerah_1798638087779.jpg';
import kerajinanXiGenapCover from '../../assets/images/pkwu_xi_genap_kerajinan_ruang_1798638519433.jpg';
import rekayasaXiGenapCover from '../../assets/images/pkwu_xi_genap_rekayasa_energi_1798638521781.jpg';
import budidayaXiGenapCover from '../../assets/images/pkwu_xi_genap_budidaya_ikanhias_1798638522024.jpg';
import pengolahanXiGenapCover from '../../assets/images/pkwu_xi_genap_pengolahan_internasional_1798638521945.jpg';
import kerajinanXiiGanjilCover from '../../assets/images/pkwu_xii_ganjil_kerajinan_lokal_1798639012376.jpg';
import rekayasaXiiGanjilCover from '../../assets/images/pkwu_xii_ganjil_rekayasa_jasa_1798639013817.jpg';
import budidayaXiiGanjilCover from '../../assets/images/pkwu_xii_ganjil_budidaya_unggas_1798639014573.jpg';
import pengolahanXiiGanjilCover from '../../assets/images/pkwu_xii_ganjil_pengolahan_modifikasi_1798639013900.jpg';
import kerajinanXiiGenapCover from '../../assets/images/pkwu_xii_genap_kerajinan_kreatif_1798639341338.jpg';
import rekayasaXiiGenapCover from '../../assets/images/pkwu_xii_genap_rekayasa_terapan_1798639346853.jpg';
import budidayaXiiGenapCover from '../../assets/images/pkwu_xii_genap_budidaya_unggul_1798639343350.jpg';
import pengolahanXiiGenapCover from '../../assets/images/pkwu_xii_genap_pengolahan_fungsional_1798639343183.jpg';
import seniRupaXGanjilCover from '../../assets/images/seni_x_ganjil_rupa_1798690415656.jpg';
import seniMusikXGanjilCover from '../../assets/images/seni_x_ganjil_musik_1798690415608.jpg';
import seniTariXGanjilCover from '../../assets/images/seni_x_ganjil_tari_1798690416788.jpg';
import seniTeaterXGanjilCover from '../../assets/images/seni_x_ganjil_teater_1798690416581.jpg';
import seniRupaXGenapCover from '../../assets/images/seni_x_genap_rupa_1798690418147.jpg';
import seniMusikXGenapCover from '../../assets/images/seni_x_genap_musik_1798690417397.jpg';
import seniRupaXiGanjilCover from '../../assets/images/seni_xi_ganjil_rupa_1798705258951.jpg';
import seniMusikXiGanjilCover from '../../assets/images/seni_xi_ganjil_musik_1798705258674.jpg';
import seniTariXiGanjilCover from '../../assets/images/seni_xi_ganjil_tari_1798705259297.jpg';
import seniTeaterXiGanjilCover from '../../assets/images/seni_xi_ganjil_teater_1798705261140.jpg';
import seniRupaXiGenapCover from '../../assets/images/seni_xi_genap_rupa_1798705259696.jpg';
import seniMusikXiGenapCover from '../../assets/images/seni_xi_genap_musik_1798705259816.jpg';
import seniRupaXiiGanjilCover from '../../assets/images/seni_xii_ganjil_rupa_1798640038923.jpg';
import seniMusikXiiGanjilCover from '../../assets/images/seni_xii_ganjil_musik_1798640039969.jpg';
import seniTariXiiGanjilCover from '../../assets/images/seni_xii_ganjil_tari_1798640039414.jpg';
import seniTeaterXiiGanjilCover from '../../assets/images/seni_xii_ganjil_teater_1798640040623.jpg';
import seniRupaXiiGenapCover from '../../assets/images/seni_xii_genap_rupa_pameran_1798640378862.jpg';
import seniMusikXiiGenapCover from '../../assets/images/seni_xii_genap_musik_konser_1798640379938.jpg';
import seniTariXiiGenapCover from '../../assets/images/seni_xii_genap_tari_kritik_1798640380859.jpg';
import seniTeaterXiiGenapCover from '../../assets/images/seni_xii_genap_teater_pentas_1798640378711.jpg';
import ekonomiBab1Cover from '../../assets/images/ekonomi_x_ganjil_bab1_kelangkaan_1798641241076.jpg';
import ekonomiBab2Cover from '../../assets/images/ekonomi_x_ganjil_bab2_sistem_1798641244444.jpg';
import ekonomiBab3Cover from '../../assets/images/ekonomi_x_ganjil_bab3_pelaku_1798641244864.jpg';
import ekonomiBab4Cover from '../../assets/images/ekonomi_x_ganjil_bab4_pasar_1798641244941.jpg';
import ekonomiTema1Cover from '../../assets/images/ekonomi_x_genap_tema1_pembayaran_1798641761037.jpg';
import ekonomiTema2Cover from '../../assets/images/ekonomi_x_genap_tema2_otoritas_1798641763067.jpg';
import ekonomiTema3Cover from '../../assets/images/ekonomi_x_genap_tema3_lembaga_1798641762683.jpg';
import ekonomiXiTopik1Cover from '../../assets/images/ekonomi_xi_ganjil_topik1_badanusaha_1798642212711.jpg';
import ekonomiXiTopik2Cover from '../../assets/images/ekonomi_xi_ganjil_topik2_pendapatan_1798642214778.jpg';
import ekonomiXiTopik3Cover from '../../assets/images/ekonomi_xi_ganjil_topik3_pembangunan_1798642214293.jpg';
import ekonomiXiTopik4Cover from '../../assets/images/ekonomi_xi_ganjil_topik4_ketenagakerjaan_1798642214766.jpg';
import ekonomiXiTopik5Cover from '../../assets/images/ekonomi_xi_ganjil_topik5_inflasi_1798642215297.jpg';
import ekonomiXiGenapTopik1Cover from '../../assets/images/ekonomi_xi_genap_topik1_uang_ihk_1798642512242.jpg';
import ekonomiXiGenapTopik2Cover from '../../assets/images/ekonomi_xi_genap_topik2_moneter_fiskal_1798642513235.jpg';
import ekonomiXiGenapTopik3Cover from '../../assets/images/ekonomi_xi_genap_topik3_internasional_1798642512276.jpg';
import ekonomiXiiBab1Cover from '../../assets/images/ekonomi_xii_ganjil_bab1_pertumbuhan_1798642967180.jpg';
import ekonomiXiiBab2Cover from '../../assets/images/ekonomi_xii_ganjil_bab2_internasional_1798642967360.jpg';
import ekonomiXiiGenapTopik1Cover from '../../assets/images/ekonomi_xii_genap_topik1_akuntansi_1798643294060.jpg';
import ekonomiXiiGenapTopik2Cover from '../../assets/images/ekonomi_xii_genap_topik2_apbn_apbd_1798643293587.jpg';
import ekonomiXiiGenapTopik3Cover from '../../assets/images/ekonomi_xii_genap_topik3_kerjasama_1798643293546.jpg';
import bindoBab1Cover from '../../assets/images/bindo_x_ganjil_bab1_lho_1798706362344.jpg';
import bindoBab2Cover from '../../assets/images/bindo_x_ganjil_bab2_anekdot_1798706363698.jpg';
import bindoBab3Cover from '../../assets/images/bindo_x_ganjil_bab3_hikayat_1798706364434.jpg';
import bindoBab4Cover from '../../assets/images/bindo_x_genap_bab4_negosiasi_1798706364846.jpg';
import bindoBab5Cover from '../../assets/images/bindo_x_genap_bab5_biografi_1798706365827.jpg';
import bindoBab6Cover from '../../assets/images/bindo_x_genap_bab6_puisi_1798706366146.jpg';
import bindoXiBab1Cover from '../../assets/images/bindo_xi_ganjil_bab1_pangan_1798706837608.jpg';
import bindoXiBab2Cover from '../../assets/images/bindo_xi_ganjil_bab2_berita_1798706838399.jpg';
import bindoXiBab3Cover from '../../assets/images/bindo_xi_ganjil_bab3_cerpen_1798706838871.jpg';
import bindoXiBab4Cover from '../../assets/images/bindo_xi_genap_bab4_puisi_1798706838437.jpg';
import bindoXiBab5Cover from '../../assets/images/bindo_xi_genap_bab5_drama_1798706839489.jpg';
import bindoXiBab6Cover from '../../assets/images/bindo_xi_genap_bab6_ilmiah_1798706840438.jpg';
import bindoXiiBab1Cover from '../../assets/images/bindo_xii_ganjil_bab1_tokoh_1798707575159.jpg';
import bindoXiiBab2Cover from '../../assets/images/bindo_xii_ganjil_bab2_wirausaha_1798707574254.jpg';
import bindoXiiBab3Cover from '../../assets/images/bindo_xii_ganjil_bab3_ai_1798707573654.jpg';
import bindoXiiBab4Cover from '../../assets/images/bindo_xii_genap_bab4_perundungan_1798707574664.jpg';
import bindoXiiBab5Cover from '../../assets/images/bindo_xii_genap_bab5_kearifan_1798707574355.jpg';
import bindoXiiBab6Cover from '../../assets/images/bindo_xii_genap_bab6_lingkungan_1798707575559.jpg';
import paiXBab1Cover from '../../assets/images/pai_x_ganjil_bab1_etos_1798708247658.jpg';
import paiXBab2Cover from '../../assets/images/pai_x_ganjil_bab2_iman_1798708248553.jpg';
import paiXBab4Cover from '../../assets/images/pai_x_ganjil_bab4_syariah_1798708249246.jpg';
import paiXBab7Cover from '../../assets/images/pai_x_genap_bab7_mahabbah_1798708249419.jpg';
import paiXBab9Cover from '../../assets/images/pai_x_genap_bab9_maqashid_1798708250049.jpg';
import paiXBab10Cover from '../../assets/images/pai_x_genap_bab10_walisongo_1798708249574.jpg';
import paiXiBab1Cover from '../../assets/images/pai_xi_ganjil_bab1_iptek_1798709611779.jpg';
import paiXiBab4Cover from '../../assets/images/pai_xi_ganjil_bab4_dakwah_1798709612920.jpg';
import paiXiBab5Cover from '../../assets/images/pai_xi_ganjil_bab5_ulama_1798709612697.jpg';
import paiXiBab6Cover from '../../assets/images/pai_xi_genap_bab6_toleransi_1798709613257.jpg';
import paiXiBab8Cover from '../../assets/images/pai_xi_genap_bab8_medsos_1798709614067.jpg';
import paiXiBab10Cover from '../../assets/images/pai_xi_genap_bab10_modern_1798709614917.jpg';
import paiXiiBab1Cover from '../../assets/images/pai_xii_ganjil_bab1_sabar_1798710112327.jpg';
import paiXiiBab4Cover from '../../assets/images/pai_xii_ganjil_bab4_mawaris_1798710112814.jpg';
import paiXiiBab5Cover from '../../assets/images/pai_xii_ganjil_bab5_peradaban_1798710113873.jpg';
import paiXiiBab6Cover from '../../assets/images/pai_xii_genap_bab6_moderasi_1798710115281.jpg';
import paiXiiBab8Cover from '../../assets/images/pai_xii_genap_bab8_inovatif_1798710113745.jpg';
import paiXiiBab10Cover from '../../assets/images/pai_xii_genap_bab10_organisasi_1798710115797.jpg';
import pknXBab1Cover from '../../assets/images/pkn_x_ganjil_bab1_pancasila_1798715002237.jpg';
import pknXBab3Cover from '../../assets/images/pkn_x_ganjil_bab3_konstitusi_1798715001985.jpg';
import pknXBab4Cover from '../../assets/images/pkn_x_ganjil_bab4_nkri_1798715001896.jpg';
import pknXGenapBab1Cover from '../../assets/images/pkn_x_genap_bab1_kebinekaan_1798715002899.jpg';
import pknXGenapBab2Cover from '../../assets/images/pkn_x_genap_bab2_hakwajib_1798715001865.jpg';
import pknXGenapBab3Cover from '../../assets/images/pkn_x_genap_bab3_digital_1798715002150.jpg';
import pknXiBab1Cover from '../../assets/images/pkn_xi_ganjil_bab1_menjiwai_1798715429847.jpg';
import pknXiBab2Cover from '../../assets/images/pkn_xi_ganjil_bab2_demokrasi_1798715432008.jpg';
import pknXiGenapBab1Cover from '../../assets/images/pkn_xi_genap_bab1_harmoni_1798715431506.jpg';
import pknXiGenapBab2Cover from '../../assets/images/pkn_xi_genap_bab2_belanegara_1798715432771.jpg';
import pknXiGenapBab3Cover from '../../assets/images/pkn_xi_genap_bab3_diplomasi_1798715431708.jpg';
import pknXiiBab1Cover from '../../assets/images/pkn_xii_ganjil_bab1_pengamalan_1798715723194.jpg';
import pknXiiBab2Cover from '../../assets/images/pkn_xii_ganjil_bab2_huquq_1798715723965.jpg';
import pknXiiBab3Cover from '../../assets/images/pkn_xii_ganjil_bab3_hukum_1798715724481.jpg';
import pknXiiBab4Cover from '../../assets/images/pkn_xii_ganjil_bab4_iptek_1798715725845.jpg';
import pknXiiGenapBab1Cover from '../../assets/images/pkn_xii_genap_bab1_persatuan_1798715724988.jpg';
import pknXiiGenapBab2Cover from '../../assets/images/pkn_xii_genap_bab2_emas2045_1798715726561.jpg';
import fisikaXBab1Cover from '../../assets/images/fisika_x_ganjil_bab1_alatukur_1798718177821.jpg';
import fisikaXBab3Cover from '../../assets/images/fisika_x_ganjil_bab3_notasi_1798718178109.jpg';
import fisikaXGenapBab5Cover from '../../assets/images/fisika_x_genap_bab5_energi_1798718177276.jpg';
import fisikaXGenapBab6Cover from '../../assets/images/fisika_x_genap_bab6_terbarukan_1798718178226.jpg';
import fisikaXGenapBab7Cover from '../../assets/images/fisika_x_genap_bab7_iklim_1798718179441.jpg';
import fisikaXGenapBab8Cover from '../../assets/images/fisika_x_genap_bab8_lokal_1798718179744.jpg';
import fisikaXiBab1Cover from '../../assets/images/fisika_xi_ganjil_bab1_vektor_1798717954047.jpg';
import fisikaXiBab2Cover from '../../assets/images/fisika_xi_ganjil_bab2_kinematika_1798717954275.jpg';
import fisikaXiBab3Cover from '../../assets/images/fisika_xi_ganjil_bab3_dinamika_1798717954507.jpg';
import fisikaXiBab4Cover from '../../assets/images/fisika_xi_ganjil_bab4_fluida_1798717955548.jpg';
import fisikaXiGenapBab5Cover from '../../assets/images/fisika_xi_genap_bab5_gelombang_1798717955876.jpg';
import fisikaXiGenapBab6Cover from '../../assets/images/fisika_xi_genap_bab6_kalor_1798717954519.jpg';
import fisikaXiiBab1Cover from '../../assets/images/fisika_xii_ganjil_bab1_statis_1798717565019.jpg';
import fisikaXiiBab3Cover from '../../assets/images/fisika_xii_ganjil_bab3_magnet_1798717564178.jpg';
import fisikaXiiBab5Cover from '../../assets/images/fisika_xii_ganjil_bab5_emwave_1798717568113.jpg';
import fisikaXiiGenapBab6Cover from '../../assets/images/fisika_xii_genap_bab6_elektronika_1798717567272.jpg';
import fisikaXiiGenapBab8Cover from '../../assets/images/fisika_xii_genap_bab8_kuantum_1798717569182.jpg';
import fisikaXiiGenapBab9Cover from '../../assets/images/fisika_xii_genap_bab9_inti_1798717568412.jpg';
import biologiXBab1Cover from '../../assets/images/biologi_x_ganjil_bab1_ruanglingkup_1798719080009.jpg';
import biologiXBab2Cover from '../../assets/images/biologi_x_ganjil_bab2_keanekaragaman_1798719081497.jpg';
import biologiXBab4Cover from '../../assets/images/biologi_x_ganjil_bab4_virus_1798719082267.jpg';
import biologiXGenapBab6Cover from '../../assets/images/biologi_x_genap_bab6_protistafungi_1798719083118.jpg';
import biologiXGenapBab7Cover from '../../assets/images/biologi_x_genap_bab7_plantaeanimalia_1798719083664.jpg';
import biologiXGenapBab8Cover from '../../assets/images/biologi_x_genap_bab8_ekosistem_1798719083584.jpg';
import biologiXiBab1Cover from '../../assets/images/biologi_xi_ganjil_bab1_sel_1798721279906.jpg';
import biologiXiBab3Cover from '../../assets/images/biologi_xi_ganjil_bab3_tumbuhan_1798721279092.jpg';
import biologiXiBab4Cover from '../../assets/images/biologi_xi_ganjil_bab4_manusia_1798721279700.jpg';
import biologiXiGenapBab6Cover from '../../assets/images/biologi_xi_genap_bab6_mobilitas_1798721280233.jpg';
import biologiXiiBab1Cover from '../../assets/images/biologi_xii_bab1_enzim_1798793127413.jpg';
import biologiXiiBab2Cover from '../../assets/images/biologi_xii_bab2_genetika_1798793128044.jpg';
import biologiXiiBab3Cover from '../../assets/images/biologi_xii_bab3_evolusi_1798793128517.jpg';
import biologiXiiBab4Cover from '../../assets/images/biologi_xii_bab4_bioteknologi_1798793128612.jpg';
import type {
  BahanAjarHppData,
  BahanAjarIllustration,
  BahanAjarMarketingData,
  BahanAjarModule,
  BahanAjarPackagingLevels,
  BahanAjarProductionStep,
  BahanAjarSixMItem,
  BahanAjarSwotData,
  PkwuBookField,
  PkwuCoverKey,
} from '../../lib/bahanAjarTypes';
import { CuratedBookCoverSvg } from './CuratedBookCoverSvg';

const COVER_MAP: Partial<Record<PkwuCoverKey, string>> = {
  kerajinan: kerajinanCover,
  rekayasa: rekayasaCover,
  budidaya: budidayaCover,
  pengolahan: pengolahanCover,
  kerajinan_genap: kerajinanGenapCover,
  rekayasa_genap: rekayasaGenapCover,
  budidaya_genap: budidayaGenapCover,
  pengolahan_genap: pengolahanGenapCover,
  kerajinan_xi_ganjil: kerajinanXiGanjilCover,
  rekayasa_xi_ganjil: rekayasaXiGanjilCover,
  budidaya_xi_ganjil: budidayaXiGanjilCover,
  pengolahan_xi_ganjil: pengolahanXiGanjilCover,
  kerajinan_xi_genap: kerajinanXiGenapCover,
  rekayasa_xi_genap: rekayasaXiGenapCover,
  budidaya_xi_genap: budidayaXiGenapCover,
  pengolahan_xi_genap: pengolahanXiGenapCover,
  kerajinan_xii_ganjil: kerajinanXiiGanjilCover,
  rekayasa_xii_ganjil: rekayasaXiiGanjilCover,
  budidaya_xii_ganjil: budidayaXiiGanjilCover,
  pengolahan_xii_ganjil: pengolahanXiiGanjilCover,
  kerajinan_xii_genap: kerajinanXiiGenapCover,
  rekayasa_xii_genap: rekayasaXiiGenapCover,
  budidaya_xii_genap: budidayaXiiGenapCover,
  pengolahan_xii_genap: pengolahanXiiGenapCover,
  seni_rupa_x_ganjil: seniRupaXGanjilCover,
  seni_musik_x_ganjil: seniMusikXGanjilCover,
  seni_tari_x_ganjil: seniTariXGanjilCover,
  seni_teater_x_ganjil: seniTeaterXGanjilCover,
  seni_rupa_x_genap: seniRupaXGenapCover,
  seni_musik_x_genap: seniMusikXGenapCover,
  seni_rupa_xi_ganjil: seniRupaXiGanjilCover,
  seni_musik_xi_ganjil: seniMusikXiGanjilCover,
  seni_tari_xi_ganjil: seniTariXiGanjilCover,
  seni_teater_xi_ganjil: seniTeaterXiGanjilCover,
  seni_rupa_xi_genap: seniRupaXiGenapCover,
  seni_musik_xi_genap: seniMusikXiGenapCover,
  seni_rupa_xii_ganjil: seniRupaXiiGanjilCover,
  seni_musik_xii_ganjil: seniMusikXiiGanjilCover,
  seni_tari_xii_ganjil: seniTariXiiGanjilCover,
  seni_teater_xii_ganjil: seniTeaterXiiGanjilCover,
  seni_rupa_xii_genap: seniRupaXiiGenapCover,
  seni_musik_xii_genap: seniMusikXiiGenapCover,
  seni_tari_xii_genap: seniTariXiiGenapCover,
  seni_teater_xii_genap: seniTeaterXiiGenapCover,
  ekonomi_x_ganjil_bab1: ekonomiBab1Cover,
  ekonomi_x_ganjil_bab2: ekonomiBab2Cover,
  ekonomi_x_ganjil_bab3: ekonomiBab3Cover,
  ekonomi_x_ganjil_bab4: ekonomiBab4Cover,
  ekonomi_x_genap_tema1: ekonomiTema1Cover,
  ekonomi_x_genap_tema2: ekonomiTema2Cover,
  ekonomi_x_genap_tema3: ekonomiTema3Cover,
  ekonomi_xi_ganjil_topik1: ekonomiXiTopik1Cover,
  ekonomi_xi_ganjil_topik2: ekonomiXiTopik2Cover,
  ekonomi_xi_ganjil_topik3: ekonomiXiTopik3Cover,
  ekonomi_xi_ganjil_topik4: ekonomiXiTopik4Cover,
  ekonomi_xi_ganjil_topik5: ekonomiXiTopik5Cover,
  ekonomi_xi_genap_topik1: ekonomiXiGenapTopik1Cover,
  ekonomi_xi_genap_topik2: ekonomiXiGenapTopik2Cover,
  ekonomi_xi_genap_topik3: ekonomiXiGenapTopik3Cover,
  ekonomi_xii_ganjil_bab1: ekonomiXiiBab1Cover,
  ekonomi_xii_ganjil_bab2: ekonomiXiiBab2Cover,
  ekonomi_xii_genap_topik1: ekonomiXiiGenapTopik1Cover,
  ekonomi_xii_genap_topik2: ekonomiXiiGenapTopik2Cover,
  ekonomi_xii_genap_topik3: ekonomiXiiGenapTopik3Cover,
  bindo_x_ganjil_bab1: bindoBab1Cover,
  bindo_x_ganjil_bab2: bindoBab2Cover,
  bindo_x_ganjil_bab3: bindoBab3Cover,
  bindo_x_genap_bab4: bindoBab4Cover,
  bindo_x_genap_bab5: bindoBab5Cover,
  bindo_x_genap_bab6: bindoBab6Cover,
  bindo_xi_ganjil_bab1: bindoXiBab1Cover,
  bindo_xi_ganjil_bab2: bindoXiBab2Cover,
  bindo_xi_ganjil_bab3: bindoXiBab3Cover,
  bindo_xi_genap_bab4: bindoXiBab4Cover,
  bindo_xi_genap_bab5: bindoXiBab5Cover,
  bindo_xi_genap_bab6: bindoXiBab6Cover,
  bindo_xii_ganjil_bab1: bindoXiiBab1Cover,
  bindo_xii_ganjil_bab2: bindoXiiBab2Cover,
  bindo_xii_ganjil_bab3: bindoXiiBab3Cover,
  bindo_xii_genap_bab4: bindoXiiBab4Cover,
  bindo_xii_genap_bab5: bindoXiiBab5Cover,
  bindo_xii_genap_bab6: bindoXiiBab6Cover,
  pai_x_ganjil_bab1: paiXBab1Cover,
  pai_x_ganjil_bab2: paiXBab2Cover,
  pai_x_ganjil_bab4: paiXBab4Cover,
  pai_x_genap_bab7: paiXBab7Cover,
  pai_x_genap_bab9: paiXBab9Cover,
  pai_x_genap_bab10: paiXBab10Cover,
  pai_xi_ganjil_bab1: paiXiBab1Cover,
  pai_xi_ganjil_bab4: paiXiBab4Cover,
  pai_xi_ganjil_bab5: paiXiBab5Cover,
  pai_xi_genap_bab6: paiXiBab6Cover,
  pai_xi_genap_bab8: paiXiBab8Cover,
  pai_xi_genap_bab10: paiXiBab10Cover,
  pai_xii_ganjil_bab1: paiXiiBab1Cover,
  pai_xii_ganjil_bab4: paiXiiBab4Cover,
  pai_xii_ganjil_bab5: paiXiiBab5Cover,
  pai_xii_genap_bab6: paiXiiBab6Cover,
  pai_xii_genap_bab8: paiXiiBab8Cover,
  pai_xii_genap_bab10: paiXiiBab10Cover,
  pkn_x_ganjil_bab1: pknXBab1Cover,
  pkn_x_ganjil_bab3: pknXBab3Cover,
  pkn_x_ganjil_bab4: pknXBab4Cover,
  pkn_x_genap_bab1: pknXGenapBab1Cover,
  pkn_x_genap_bab2: pknXGenapBab2Cover,
  pkn_x_genap_bab3: pknXGenapBab3Cover,
  pkn_xi_ganjil_bab1: pknXiBab1Cover,
  pkn_xi_ganjil_bab2: pknXiBab2Cover,
  pkn_xi_genap_bab1: pknXiGenapBab1Cover,
  pkn_xi_genap_bab2: pknXiGenapBab2Cover,
  pkn_xi_genap_bab3: pknXiGenapBab3Cover,
  pkn_xii_ganjil_bab1: pknXiiBab1Cover,
  pkn_xii_ganjil_bab2: pknXiiBab2Cover,
  pkn_xii_ganjil_bab3: pknXiiBab3Cover,
  pkn_xii_ganjil_bab4: pknXiiBab4Cover,
  pkn_xii_genap_bab1: pknXiiGenapBab1Cover,
  pkn_xii_genap_bab2: pknXiiGenapBab2Cover,
  fisika_x_ganjil_bab1: fisikaXBab1Cover,
  fisika_x_ganjil_bab3: fisikaXBab3Cover,
  fisika_x_genap_bab5: fisikaXGenapBab5Cover,
  fisika_x_genap_bab6: fisikaXGenapBab6Cover,
  fisika_x_genap_bab7: fisikaXGenapBab7Cover,
  fisika_x_genap_bab8: fisikaXGenapBab8Cover,
  fisika_xi_ganjil_bab1: fisikaXiBab1Cover,
  fisika_xi_ganjil_bab2: fisikaXiBab2Cover,
  fisika_xi_ganjil_bab3: fisikaXiBab3Cover,
  fisika_xi_ganjil_bab4: fisikaXiBab4Cover,
  fisika_xi_genap_bab5: fisikaXiGenapBab5Cover,
  fisika_xi_genap_bab6: fisikaXiGenapBab6Cover,
  fisika_xii_ganjil_bab1: fisikaXiiBab1Cover,
  fisika_xii_ganjil_bab3: fisikaXiiBab3Cover,
  fisika_xii_ganjil_bab5: fisikaXiiBab5Cover,
  fisika_xii_genap_bab6: fisikaXiiGenapBab6Cover,
  fisika_xii_genap_bab8: fisikaXiiGenapBab8Cover,
  fisika_xii_genap_bab9: fisikaXiiGenapBab9Cover,
  biologi_x_ganjil_bab1: biologiXBab1Cover,
  biologi_x_ganjil_bab2: biologiXBab2Cover,
  biologi_x_ganjil_bab4: biologiXBab4Cover,
  biologi_x_genap_bab6: biologiXGenapBab6Cover,
  biologi_x_genap_bab7: biologiXGenapBab7Cover,
  biologi_x_genap_bab8: biologiXGenapBab8Cover,
  biologi_xi_ganjil_bab1: biologiXiBab1Cover,
  biologi_xi_ganjil_bab3: biologiXiBab3Cover,
  biologi_xi_ganjil_bab4: biologiXiBab4Cover,
  biologi_xi_genap_bab6: biologiXiGenapBab6Cover,
  biologi_xii_ganjil_bab1: biologiXiiBab1Cover,
  biologi_xii_ganjil_bab2: biologiXiiBab2Cover,
  biologi_xii_genap_bab3: biologiXiiBab3Cover,
  biologi_xii_genap_bab4: biologiXiiBab4Cover,
};

export function getPkwuCoverSrc(
  coverKey?: PkwuCoverKey,
  coverImage?: string,
): string | undefined {
  if (coverKey && COVER_MAP[coverKey]) return COVER_MAP[coverKey];
  if (coverImage) return coverImage;
  return undefined;
}

interface FieldTheme {
  accentBg: string;
  accentText: string;
  softBg: string;
  softBorder: string;
  badgeClass: string;
  gradientFallback: string;
  hexPrimary: string;
  hexSecondary: string;
}

const FIELD_THEMES: Record<PkwuBookField, FieldTheme> = {
  Kerajinan: {
    accentBg: 'bg-amber-700',
    accentText: 'text-amber-900',
    softBg: 'bg-amber-50/70',
    softBorder: 'border-amber-200',
    badgeClass: 'bg-amber-600 text-white',
    gradientFallback: 'from-amber-700 via-orange-600 to-emerald-800',
    hexPrimary: '#B45309',
    hexSecondary: '#047857',
  },
  Rekayasa: {
    accentBg: 'bg-sky-700',
    accentText: 'text-sky-900',
    softBg: 'bg-sky-50/70',
    softBorder: 'border-sky-200',
    badgeClass: 'bg-sky-700 text-white',
    gradientFallback: 'from-slate-800 via-sky-700 to-amber-600',
    hexPrimary: '#0369A1',
    hexSecondary: '#D97706',
  },
  Budidaya: {
    accentBg: 'bg-emerald-700',
    accentText: 'text-emerald-900',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-200',
    badgeClass: 'bg-emerald-700 text-white',
    gradientFallback: 'from-emerald-800 via-green-600 to-amber-500',
    hexPrimary: '#047857',
    hexSecondary: '#D97706',
  },
  Pengolahan: {
    accentBg: 'bg-orange-700',
    accentText: 'text-orange-900',
    softBg: 'bg-orange-50/70',
    softBorder: 'border-orange-200',
    badgeClass: 'bg-orange-600 text-white',
    gradientFallback: 'from-orange-700 via-amber-600 to-emerald-700',
    hexPrimary: '#C2410C',
    hexSecondary: '#059669',
  },
  'Seni Rupa': {
    accentBg: 'bg-blue-700',
    accentText: 'text-blue-900',
    softBg: 'bg-blue-50/70',
    softBorder: 'border-blue-200',
    badgeClass: 'bg-blue-700 text-white',
    gradientFallback: 'from-blue-800 via-indigo-600 to-amber-600',
    hexPrimary: '#1D4ED8',
    hexSecondary: '#D97706',
  },
  'Seni Musik': {
    accentBg: 'bg-indigo-700',
    accentText: 'text-indigo-900',
    softBg: 'bg-indigo-50/70',
    softBorder: 'border-indigo-200',
    badgeClass: 'bg-indigo-700 text-white',
    gradientFallback: 'from-indigo-900 via-violet-700 to-amber-600',
    hexPrimary: '#4338CA',
    hexSecondary: '#D97706',
  },
  'Seni Tari': {
    accentBg: 'bg-rose-700',
    accentText: 'text-rose-900',
    softBg: 'bg-rose-50/70',
    softBorder: 'border-rose-200',
    badgeClass: 'bg-rose-700 text-white',
    gradientFallback: 'from-rose-800 via-amber-600 to-emerald-700',
    hexPrimary: '#BE123C',
    hexSecondary: '#047857',
  },
  'Seni Teater': {
    accentBg: 'bg-slate-800',
    accentText: 'text-slate-900',
    softBg: 'bg-slate-50/80',
    softBorder: 'border-slate-300',
    badgeClass: 'bg-slate-800 text-white',
    gradientFallback: 'from-slate-900 via-rose-800 to-amber-600',
    hexPrimary: '#1E293B',
    hexSecondary: '#B45309',
  },
  'Bab 1': {
    accentBg: 'bg-teal-700',
    accentText: 'text-teal-900',
    softBg: 'bg-teal-50/70',
    softBorder: 'border-teal-200',
    badgeClass: 'bg-teal-700 text-white',
    gradientFallback: 'from-teal-800 via-emerald-600 to-amber-500',
    hexPrimary: '#0F766E',
    hexSecondary: '#D97706',
  },
  'Bab 2': {
    accentBg: 'bg-emerald-700',
    accentText: 'text-emerald-900',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-200',
    badgeClass: 'bg-emerald-700 text-white',
    gradientFallback: 'from-emerald-800 via-sky-700 to-amber-600',
    hexPrimary: '#047857',
    hexSecondary: '#0369A1',
  },
  'Bab 3': {
    accentBg: 'bg-sky-700',
    accentText: 'text-sky-900',
    softBg: 'bg-sky-50/70',
    softBorder: 'border-sky-200',
    badgeClass: 'bg-sky-700 text-white',
    gradientFallback: 'from-sky-800 via-teal-600 to-amber-600',
    hexPrimary: '#0369A1',
    hexSecondary: '#B45309',
  },
  'Bab 4': {
    accentBg: 'bg-amber-700',
    accentText: 'text-amber-900',
    softBg: 'bg-amber-50/70',
    softBorder: 'border-amber-200',
    badgeClass: 'bg-amber-700 text-white',
    gradientFallback: 'from-amber-700 via-emerald-700 to-sky-700',
    hexPrimary: '#B45309',
    hexSecondary: '#047857',
  },
  'Bab 5': {
    accentBg: 'bg-indigo-700',
    accentText: 'text-indigo-900',
    softBg: 'bg-indigo-50/70',
    softBorder: 'border-indigo-200',
    badgeClass: 'bg-indigo-700 text-white',
    gradientFallback: 'from-indigo-800 via-amber-700 to-emerald-800',
    hexPrimary: '#4338CA',
    hexSecondary: '#B45309',
  },
  'Bab 6': {
    accentBg: 'bg-violet-700',
    accentText: 'text-violet-900',
    softBg: 'bg-violet-50/70',
    softBorder: 'border-violet-200',
    badgeClass: 'bg-violet-700 text-white',
    gradientFallback: 'from-violet-900 via-indigo-700 to-amber-500',
    hexPrimary: '#6D28D9',
    hexSecondary: '#D97706',
  },
  'Bab 7': {
    accentBg: 'bg-slate-800',
    accentText: 'text-slate-900',
    softBg: 'bg-slate-50/80',
    softBorder: 'border-slate-300',
    badgeClass: 'bg-slate-800 text-white',
    gradientFallback: 'from-slate-900 via-sky-800 to-rose-800',
    hexPrimary: '#1E293B',
    hexSecondary: '#0284C7',
  },
  'Bab 8': {
    accentBg: 'bg-teal-700',
    accentText: 'text-teal-900',
    softBg: 'bg-teal-50/80',
    softBorder: 'border-teal-200',
    badgeClass: 'bg-teal-700 text-white',
    gradientFallback: 'from-teal-800 via-emerald-700 to-amber-600',
    hexPrimary: '#0F766E',
    hexSecondary: '#D97706',
  },
  'Bab 9': {
    accentBg: 'bg-emerald-700',
    accentText: 'text-emerald-900',
    softBg: 'bg-emerald-50/80',
    softBorder: 'border-emerald-200',
    badgeClass: 'bg-emerald-700 text-white',
    gradientFallback: 'from-emerald-800 via-teal-700 to-amber-500',
    hexPrimary: '#047857',
    hexSecondary: '#F59E0B',
  },
  'Bab 10': {
    accentBg: 'bg-amber-700',
    accentText: 'text-amber-900',
    softBg: 'bg-amber-50/80',
    softBorder: 'border-amber-200',
    badgeClass: 'bg-amber-700 text-white',
    gradientFallback: 'from-amber-800 via-orange-700 to-slate-800',
    hexPrimary: '#B45309',
    hexSecondary: '#0F766E',
  },
  'Tema 1': {
    accentBg: 'bg-teal-700',
    accentText: 'text-teal-900',
    softBg: 'bg-teal-50/70',
    softBorder: 'border-teal-200',
    badgeClass: 'bg-teal-700 text-white',
    gradientFallback: 'from-teal-800 via-emerald-600 to-amber-500',
    hexPrimary: '#0F766E',
    hexSecondary: '#D97706',
  },
  'Tema 2': {
    accentBg: 'bg-indigo-700',
    accentText: 'text-indigo-900',
    softBg: 'bg-indigo-50/70',
    softBorder: 'border-indigo-200',
    badgeClass: 'bg-indigo-700 text-white',
    gradientFallback: 'from-indigo-900 via-slate-800 to-emerald-700',
    hexPrimary: '#3730A3',
    hexSecondary: '#047857',
  },
  'Tema 3': {
    accentBg: 'bg-emerald-700',
    accentText: 'text-emerald-900',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-200',
    badgeClass: 'bg-emerald-700 text-white',
    gradientFallback: 'from-emerald-800 via-sky-700 to-amber-600',
    hexPrimary: '#047857',
    hexSecondary: '#0369A1',
  },
  'Topik 1': {
    accentBg: 'bg-teal-700',
    accentText: 'text-teal-900',
    softBg: 'bg-teal-50/70',
    softBorder: 'border-teal-200',
    badgeClass: 'bg-teal-700 text-white',
    gradientFallback: 'from-teal-800 via-emerald-700 to-amber-600',
    hexPrimary: '#0F766E',
    hexSecondary: '#B45309',
  },
  'Topik 2': {
    accentBg: 'bg-emerald-700',
    accentText: 'text-emerald-900',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-200',
    badgeClass: 'bg-emerald-700 text-white',
    gradientFallback: 'from-emerald-800 via-amber-600 to-sky-700',
    hexPrimary: '#047857',
    hexSecondary: '#D97706',
  },
  'Topik 3': {
    accentBg: 'bg-sky-700',
    accentText: 'text-sky-900',
    softBg: 'bg-sky-50/70',
    softBorder: 'border-sky-200',
    badgeClass: 'bg-sky-700 text-white',
    gradientFallback: 'from-sky-800 via-emerald-700 to-amber-500',
    hexPrimary: '#0369A1',
    hexSecondary: '#047857',
  },
  'Topik 4': {
    accentBg: 'bg-amber-700',
    accentText: 'text-amber-900',
    softBg: 'bg-amber-50/70',
    softBorder: 'border-amber-200',
    badgeClass: 'bg-amber-700 text-white',
    gradientFallback: 'from-amber-700 via-slate-700 to-teal-700',
    hexPrimary: '#B45309',
    hexSecondary: '#0F766E',
  },
  'Topik 5': {
    accentBg: 'bg-indigo-700',
    accentText: 'text-indigo-900',
    softBg: 'bg-indigo-50/70',
    softBorder: 'border-indigo-200',
    badgeClass: 'bg-indigo-700 text-white',
    gradientFallback: 'from-indigo-900 via-amber-700 to-emerald-700',
    hexPrimary: '#3730A3',
    hexSecondary: '#B45309',
  },
};

function formatRupiah(value: number): string {
  return `Rp${Math.round(value).toLocaleString('id-ID')}`;
}

export function PkwuCoverImage({
  coverKey,
  coverImage,
  illustration,
  field,
  alt,
  className = 'h-full w-full object-cover',
}: {
  coverKey?: PkwuCoverKey;
  coverImage?: string;
  illustration?: BahanAjarIllustration;
  field?: PkwuBookField;
  alt: string;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);
  const src = getPkwuCoverSrc(coverKey, coverImage);
  const theme = FIELD_THEMES[field || 'Kerajinan'];

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (coverKey === 'seni_tari_x_genap') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-rose-900 via-amber-800 to-emerald-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="tariBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#881337" />
              <stop offset="55%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
            <radialGradient id="tariSpot" cx="50%" cy="32%" r="55%">
              <stop offset="0%" stopColor="#fde68a" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#tariBg)" />
          <rect width="400" height="300" fill="url(#tariSpot)" />
          {/* Lantai panggung & pola lantai lengkung */}
          <ellipse cx="200" cy="245" rx="170" ry="38" fill="#451a03" fillOpacity="0.45" />
          <ellipse cx="200" cy="242" rx="145" ry="26" fill="none" stroke="#fcd34d" strokeWidth="2.5" strokeDasharray="6 6" opacity="0.85" />
          <ellipse cx="200" cy="242" rx="92" ry="15" fill="none" stroke="#fde68a" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
          {/* Pita selendang dinamis */}
          <path d="M58 175 C100 90, 160 210, 210 112 C252 40, 315 170, 355 110" fill="none" stroke="#fb7185" strokeWidth="10" strokeLinecap="round" opacity="0.7" />
          <path d="M58 175 C100 90, 160 210, 210 112 C252 40, 315 170, 355 110" fill="none" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
          {/* Kipas tradisional kiri */}
          <g transform="translate(88,150) rotate(-18)">
            <path d="M0,0 L-42,-36 A55,55 0 0,1 42,-36 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <path d="M0,0 L-22,-50 M0,0 L0,-54 M0,0 L22,-50" stroke="#b45309" strokeWidth="1.5" />
          </g>
          {/* Kipas tradisional kanan */}
          <g transform="translate(312,150) rotate(18)">
            <path d="M0,0 L-42,-36 A55,55 0 0,1 42,-36 Z" fill="#ffe4e6" stroke="#be123c" strokeWidth="2" />
            <path d="M0,0 L-22,-50 M0,0 L0,-54 M0,0 L22,-50" stroke="#9f1239" strokeWidth="1.5" />
          </g>
          {/* Siluet penari tengah (pose klasik anggun) */}
          <g transform="translate(200,152)">
            <circle cx="0" cy="-58" r="14" fill="#fef3c7" />
            <path d="M-16,-62 Q0,-86 16,-62 Q8,-72 0,-70 Q-8,-72 -16,-62 Z" fill="#fbbf24" />
            <path d="M-14,-42 L14,-42 L22,22 L-22,22 Z" fill="#be123c" stroke="#fcd34d" strokeWidth="2" />
            <path d="M-24,22 L24,22 L38,84 L-38,84 Z" fill="#78350f" stroke="#fbbf24" strokeWidth="1.8" />
            <path d="M-14,-36 Q-44,-18 -64,-44" fill="none" stroke="#fef3c7" strokeWidth="8" strokeLinecap="round" />
            <path d="M14,-36 Q46,-54 68,-26" fill="none" stroke="#fef3c7" strokeWidth="8" strokeLinecap="round" />
          </g>
          {/* Penari samping kiri & kanan (formasi kelompok) */}
          <g transform="translate(128,176) scale(0.72)" opacity="0.92">
            <circle cx="0" cy="-58" r="13" fill="#fde68a" />
            <path d="M-12,-42 L12,-42 L18,22 L-18,22 Z" fill="#047857" stroke="#fcd34d" strokeWidth="2" />
            <path d="M-20,22 L20,22 L30,78 L-30,78 Z" fill="#92400e" />
            <path d="M-12,-34 Q-38,-22 -52,-42" fill="none" stroke="#fde68a" strokeWidth="7" strokeLinecap="round" />
            <path d="M12,-34 Q36,-16 48,-36" fill="none" stroke="#fde68a" strokeWidth="7" strokeLinecap="round" />
          </g>
          <g transform="translate(272,176) scale(0.72)" opacity="0.92">
            <circle cx="0" cy="-58" r="13" fill="#fde68a" />
            <path d="M-12,-42 L12,-42 L18,22 L-18,22 Z" fill="#047857" stroke="#fcd34d" strokeWidth="2" />
            <path d="M-20,22 L20,22 L30,78 L-30,78 Z" fill="#92400e" />
            <path d="M-12,-34 Q-36,-16 -48,-36" fill="none" stroke="#fde68a" strokeWidth="7" strokeLinecap="round" />
            <path d="M12,-34 Q38,-22 52,-42" fill="none" stroke="#fde68a" strokeWidth="7" strokeLinecap="round" />
          </g>
          {/* Tiga lencana pilar Wiraga · Wirama · Wirasa */}
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700" textAnchor="middle">
            <rect x="64" y="256" width="76" height="22" rx="11" fill="#ffffff" fillOpacity="0.92" />
            <text x="102" y="271" fill="#9f1239">WIRAGA</text>
            <rect x="162" y="256" width="76" height="22" rx="11" fill="#fef3c7" />
            <text x="200" y="271" fill="#92400e">WIRAMA</text>
            <rect x="260" y="256" width="76" height="22" rx="11" fill="#d1fae5" />
            <text x="298" y="271" fill="#065f46">WIRASA</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'seni_teater_x_genap') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-amber-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="teaterBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#312e81" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <polygon id="beam" points="0,0 -80,260 80,260" />
          </defs>
          <rect width="400" height="300" fill="url(#teaterBg)" />
          {/* Sorot lampu panggung */}
          <polygon points="120,0 45,250 195,250" fill="#fde68a" opacity="0.16" />
          <polygon points="280,0 205,250 355,250" fill="#fb7185" opacity="0.14" />
          <polygon points="200,0 115,255 285,255" fill="#fef3c7" opacity="0.2" />
          {/* Tirai panggung merah marun kiri & kanan */}
          <path d="M0,0 L74,0 C54,95 62,180 28,255 L0,255 Z" fill="#9f1239" />
          <path d="M400,0 L326,0 C346,95 338,180 372,255 L400,255 Z" fill="#9f1239" />
          <path d="M0,0 Q200,48 400,0 L400,24 Q200,72 0,24 Z" fill="#be123c" />
          {/* Lantai panggung kayu */}
          <polygon points="0,246 400,246 400,300 0,300" fill="#451a03" />
          <line x1="0" y1="246" x2="400" y2="246" stroke="#fbbf24" strokeWidth="2.5" />
          {/* Ikon 4 cabang seni terpadu di atas panggung */}
          <g transform="translate(200,126)">
            {/* Topeng teater tengah */}
            <path d="M-24,-18 C-24,14 -12,30 0,34 C12,30 24,14 24,-18 Q0,-30 -24,-18 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
            <circle cx="-8" cy="-4" r="3" fill="#0f172a" />
            <circle cx="8" cy="-4" r="3" fill="#0f172a" />
            <path d="M-9,11 Q0,20 9,11" fill="none" stroke="#9f1239" strokeWidth="2.5" strokeLinecap="round" />
            {/* Palet rupa kiri */}
            <ellipse cx="-82" cy="-2" rx="28" ry="20" fill="#1d4ed8" stroke="#bfdbfe" strokeWidth="2" />
            <circle cx="-94" cy="-8" r="4" fill="#fbbf24" />
            <circle cx="-80" cy="-12" r="4" fill="#fb7185" />
            <circle cx="-68" cy="-4" r="4" fill="#34d399" />
            <circle cx="-78" cy="8" r="5" fill="#0f172a" opacity="0.55" />
            {/* Not musik kanan */}
            <circle cx="80" cy="6" r="9" fill="#a78bfa" />
            <circle cx="104" cy="-2" r="9" fill="#fbbf24" />
            <path d="M88,6 L88,-28 L112,-35 L112,-2" fill="none" stroke="#fef3c7" strokeWidth="3.5" strokeLinecap="round" />
            {/* Lingkaran penghubung kolaborasi */}
            <circle cx="0" cy="-4" r="52" fill="none" stroke="#fde68a" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.7" />
          </g>
          {/* Siluet 3 pemeran di panggung */}
          <g fill="#0f172a" opacity="0.88">
            <circle cx="135" cy="196" r="10" />
            <path d="M122,208 L148,208 L153,246 L117,246 Z" />
            <circle cx="200" cy="188" r="11" />
            <path d="M185,202 L215,202 L222,246 L178,246 Z" />
            <circle cx="265" cy="196" r="10" />
            <path d="M252,208 L278,208 L283,246 L247,246 Z" />
          </g>
          {/* Label kolaborasi */}
          <g fontFamily="sans-serif" fontSize="10" fontWeight="700" textAnchor="middle">
            <rect x="78" y="260" width="244" height="22" rx="11" fill="#fef3c7" />
            <text x="200" y="275" fill="#1e293b">TEATER · RUPA · MUSIK · TARI</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'seni_tari_xi_genap') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-rose-950 via-purple-900 to-amber-800 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="tariXiBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="50%" stopColor="#881337" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#tariXiBg)" />
          {/* Sorot lampu warna tata pentas */}
          <polygon points="85,0 15,245 170,245" fill="#38bdf8" opacity="0.18" />
          <polygon points="200,0 115,248 285,248" fill="#fde68a" opacity="0.24" />
          <polygon points="315,0 230,245 385,245" fill="#fb7185" opacity="0.18" />
          {/* Bingkai truss lampu atas */}
          <rect x="0" y="0" width="400" height="12" fill="#0f172a" />
          <circle cx="85" cy="14" r="5" fill="#bae6fd" />
          <circle cx="200" cy="14" r="6" fill="#fef08a" />
          <circle cx="315" cy="14" r="5" fill="#fecdd3" />
          {/* Latar kain tapis geometris */}
          <path d="M55,48 L345,48 L345,235 L55,235 Z" fill="#4c0519" fillOpacity="0.45" stroke="#fbbf24" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M90,90 L130,68 L170,90 L130,112 Z M230,90 L270,68 L310,90 L270,112 Z" fill="none" stroke="#fcd34d" strokeWidth="1.5" opacity="0.4" />
          {/* Panggung bertingkat (riser) */}
          <rect x="0" y="232" width="400" height="68" fill="#451a03" />
          <rect x="112" y="218" width="176" height="16" rx="3" fill="#78350f" stroke="#fbbf24" strokeWidth="1.5" />
          <line x1="0" y1="232" x2="400" y2="232" stroke="#fcd34d" strokeWidth="2" />
          {/* Pita gerak kreasi emas */}
          <path d="M44,188 C95,95 162,195 212,102 C258,28 310,158 360,92" fill="none" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" opacity="0.88" />
          <path d="M44,188 C95,95 162,195 212,102 C258,28 310,158 360,92" fill="none" stroke="#fb7185" strokeWidth="10" strokeLinecap="round" opacity="0.32" />
          {/* 3 Penari kreasi baru (level rendah, tinggi, sedang) */}
          <g transform="translate(200,136)">
            <circle cx="0" cy="-50" r="13" fill="#fef3c7" />
            <path d="M-15,-54 Q0,-76 15,-54 Z" fill="#fbbf24" />
            <path d="M-13,-36 L13,-36 L20,22 L-20,22 Z" fill="#e11d48" stroke="#fde68a" strokeWidth="1.8" />
            <path d="M-22,22 L22,22 L34,82 L-34,82 Z" fill="#78350f" stroke="#fbbf24" strokeWidth="1.5" />
            <path d="M-13,-30 Q-44,-12 -66,-36" fill="none" stroke="#fef3c7" strokeWidth="7" strokeLinecap="round" />
            <path d="M13,-30 Q44,-52 68,-26" fill="none" stroke="#fef3c7" strokeWidth="7" strokeLinecap="round" />
          </g>
          <g transform="translate(106,178) scale(0.76)">
            <circle cx="0" cy="-46" r="12" fill="#fde68a" />
            <path d="M-12,-32 L12,-32 L18,22 L-18,22 Z" fill="#0d9488" stroke="#fde68a" strokeWidth="1.8" />
            <path d="M-20,22 L20,22 L30,72 L-30,72 Z" fill="#92400e" />
            <path d="M-12,-26 Q-38,-14 -54,-34" fill="none" stroke="#fde68a" strokeWidth="7" strokeLinecap="round" />
            <path d="M12,-26 Q38,-44 52,-18" fill="none" stroke="#fde68a" strokeWidth="7" strokeLinecap="round" />
          </g>
          <g transform="translate(294,178) scale(0.76)">
            <circle cx="0" cy="-46" r="12" fill="#fde68a" />
            <path d="M-12,-32 L12,-32 L18,22 L-18,22 Z" fill="#0d9488" stroke="#fde68a" strokeWidth="1.8" />
            <path d="M-20,22 L20,22 L30,72 L-30,72 Z" fill="#92400e" />
            <path d="M-12,-26 Q-38,-44 -52,-18" fill="none" stroke="#fde68a" strokeWidth="7" strokeLinecap="round" />
            <path d="M12,-26 Q38,-14 54,-34" fill="none" stroke="#fde68a" strokeWidth="7" strokeLinecap="round" />
          </g>
          {/* Lencana bawah */}
          <g fontFamily="sans-serif" fontSize="9.5" fontWeight="700" textAnchor="middle">
            <rect x="46" y="256" width="96" height="22" rx="11" fill="#fef3c7" />
            <text x="94" y="271" fill="#92400e">TARI KREASI</text>
            <rect x="152" y="256" width="96" height="22" rx="11" fill="#ffffff" fillOpacity="0.92" />
            <text x="200" y="271" fill="#9f1239">TATA LAMPU</text>
            <rect x="258" y="256" width="96" height="22" rx="11" fill="#ccfbf1" />
            <text x="306" y="271" fill="#115e59">TATA PENTAS</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'seni_teater_xi_genap') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-rose-950 to-indigo-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="teaterXiBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#4c0519" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#teaterXiBg)" />
          {/* Sorot tiga jenis teater */}
          <polygon points="82,0 24,242 142,242" fill="#fde68a" opacity="0.16" />
          <polygon points="200,0 130,242 270,242" fill="#fb7185" opacity="0.18" />
          <polygon points="318,0 258,242 376,242" fill="#93c5fd" opacity="0.16" />
          {/* Tirai atas */}
          <path d="M0,0 Q100,32 200,12 Q300,32 400,0 L400,20 Q300,48 200,28 Q100,48 0,20 Z" fill="#9f1239" />
          {/* Panel 1: Boneka (tali marionette) */}
          <g transform="translate(82,135)">
            <line x1="-22" y1="-82" x2="22" y2="-82" stroke="#fde68a" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="-14" y1="-82" x2="-18" y2="2" stroke="#fef3c7" strokeWidth="1" opacity="0.7" />
            <line x1="14" y1="-82" x2="18" y2="2" stroke="#fef3c7" strokeWidth="1" opacity="0.7" />
            <line x1="0" y1="-82" x2="0" y2="-28" stroke="#fef3c7" strokeWidth="1" opacity="0.7" />
            <circle cx="0" cy="-16" r="13" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <path d="M-16,0 L16,0 L20,44 L-20,44 Z" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
            <line x1="-18" y1="2" x2="-28" y2="26" stroke="#fef3c7" strokeWidth="5" strokeLinecap="round" />
            <line x1="18" y1="2" x2="28" y2="26" stroke="#fef3c7" strokeWidth="5" strokeLinecap="round" />
          </g>
          {/* Panel 2: Drama Musikal (topeng + notasi + mikrofon) */}
          <g transform="translate(200,128)">
            <circle cx="0" cy="0" r="46" fill="none" stroke="#fde68a" strokeWidth="1.6" strokeDasharray="5 4" opacity="0.7" />
            <path d="M-22,-18 C-22,12 -11,26 0,30 C11,26 22,12 22,-18 Q0,-28 -22,-18 Z" fill="#fef3c7" stroke="#be123c" strokeWidth="2.2" />
            <circle cx="-7" cy="-4" r="3" fill="#0f172a" />
            <circle cx="7" cy="-4" r="3" fill="#0f172a" />
            <path d="M-8,10 Q0,18 8,10" fill="none" stroke="#be123c" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-36" cy="-24" r="6" fill="#fbbf24" />
            <path d="M-30,-24 L-30,-44 L-18,-48" fill="none" stroke="#fef3c7" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="34" cy="24" r="6" fill="#fb7185" />
            <path d="M40,24 L40,4 L52,0" fill="none" stroke="#fef3c7" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          {/* Panel 3: Dramatik (naskah terbuka + topeng serius) */}
          <g transform="translate(318,136)">
            <path d="M-26,-16 L0,-8 L26,-16 L26,28 L0,36 L-26,28 Z" fill="#eff6ff" stroke="#1d4ed8" strokeWidth="2" />
            <line x1="0" y1="-8" x2="0" y2="36" stroke="#1d4ed8" strokeWidth="1.8" />
            <path d="M-19,-2 L-6,2 M-19,8 L-6,12 M-19,18 L-6,22" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
            <path d="M6,2 L19,-2 M6,12 L19,8 M6,22 L19,18" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
            <path d="M-16,-48 L16,-48 L12,-28 Q0,-22 -12,-28 Z" fill="#1e293b" stroke="#93c5fd" strokeWidth="1.8" />
            <circle cx="-5" cy="-40" r="2" fill="#93c5fd" />
            <circle cx="5" cy="-40" r="2" fill="#93c5fd" />
          </g>
          {/* Lantai panggung & 3 label */}
          <rect x="0" y="236" width="400" height="64" fill="#1e293b" />
          <line x1="0" y1="236" x2="400" y2="236" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="9.5" fontWeight="700" textAnchor="middle">
            <rect x="34" y="256" width="96" height="22" rx="11" fill="#fef3c7" />
            <text x="82" y="271" fill="#92400e">BONEKA</text>
            <rect x="152" y="256" width="96" height="22" rx="11" fill="#ffe4e6" />
            <text x="200" y="271" fill="#9f1239">MUSIKAL</text>
            <rect x="270" y="256" width="96" height="22" rx="11" fill="#dbeafe" />
            <text x="318" y="271" fill="#1e3a8a">DRAMATIK</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'bindo_x_genap_bab7') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-900 to-rose-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="debatBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#0c4a6e" />
              <stop offset="100%" stopColor="#4c0519" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#debatBg)" />
          {/* Sorot lampu forum debat */}
          <polygon points="102,0 24,230 180,230" fill="#38bdf8" opacity="0.16" />
          <polygon points="298,0 220,230 376,230" fill="#fb7185" opacity="0.16" />
          <polygon points="200,0 132,235 268,235" fill="#fde68a" opacity="0.16" />
          {/* Balon argumen Afirmasi (kiri) */}
          <g transform="translate(96,104)">
            <rect x="-56" y="-34" width="112" height="58" rx="16" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
            <polygon points="-14,24 6,24 -4,40" fill="#0284c7" stroke="#bae6fd" strokeWidth="2" />
            <rect x="-40" y="-16" width="80" height="7" rx="3.5" fill="#e0f2fe" opacity="0.95" />
            <rect x="-40" y="-3" width="60" height="6" rx="3" fill="#bae6fd" opacity="0.85" />
            <rect x="-40" y="9" width="70" height="6" rx="3" fill="#bae6fd" opacity="0.7" />
          </g>
          {/* Balon sanggahan Oposisi (kanan) */}
          <g transform="translate(304,104)">
            <rect x="-56" y="-34" width="112" height="58" rx="16" fill="#be123c" stroke="#fecdd3" strokeWidth="2" />
            <polygon points="-6,24 14,24 4,40" fill="#be123c" stroke="#fecdd3" strokeWidth="2" />
            <rect x="-40" y="-16" width="80" height="7" rx="3.5" fill="#ffe4e6" opacity="0.95" />
            <rect x="-26" y="-3" width="66" height="6" rx="3" fill="#fecdd3" opacity="0.85" />
            <rect x="-36" y="9" width="76" height="6" rx="3" fill="#fecdd3" opacity="0.7" />
          </g>
          {/* Timbangan logika & ikon ponsel pintar tengah */}
          <g transform="translate(200,82)">
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="-10" x2="0" y2="28" stroke="#fde68a" strokeWidth="3" />
            <circle cx="0" cy="-10" r="5" fill="#fbbf24" />
            <rect x="-11" y="34" width="22" height="36" rx="4" fill="#1e293b" stroke="#fde68a" strokeWidth="2" />
            <rect x="-8" y="39" width="16" height="24" rx="1.5" fill="#38bdf8" opacity="0.75" />
            <circle cx="0" cy="66" r="1.5" fill="#fde68a" />
          </g>
          {/* Podium kiri, moderator tengah, podium kanan */}
          <g transform="translate(96,204)">
            <circle cx="0" cy="-42" r="12" fill="#fde68a" />
            <path d="M-15,-28 L15,-28 L18,6 L-18,6 Z" fill="#0369a1" />
            <rect x="-26" y="6" width="52" height="34" rx="3" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
          </g>
          <g transform="translate(200,206)">
            <circle cx="0" cy="-40" r="11" fill="#fef3c7" />
            <path d="M-14,-26 L14,-26 L17,6 L-17,6 Z" fill="#475569" />
            <rect x="-24" y="6" width="48" height="32" rx="3" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8" />
          </g>
          <g transform="translate(304,204)">
            <circle cx="0" cy="-42" r="12" fill="#fde68a" />
            <path d="M-15,-28 L15,-28 L18,6 L-18,6 Z" fill="#9f1239" />
            <rect x="-26" y="6" width="52" height="34" rx="3" fill="#1e293b" stroke="#fb7185" strokeWidth="1.8" />
          </g>
          {/* Lantai panggung & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="9.5" fontWeight="700" textAnchor="middle">
            <rect x="44" y="258" width="96" height="22" rx="11" fill="#e0f2fe" />
            <text x="92" y="273" fill="#0369a1">AFIRMASI</text>
            <rect x="152" y="258" width="96" height="22" rx="11" fill="#fef3c7" />
            <text x="200" y="273" fill="#92400e">MODERATOR</text>
            <rect x="260" y="258" width="96" height="22" rx="11" fill="#ffe4e6" />
            <text x="308" y="273" fill="#9f1239">OPOSISI</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'bindo_xii_ganjil_rev1') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-amber-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="rev1Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#rev1Bg)" />
          {/* Sorot hangat gerbang masa depan */}
          <circle cx="200" cy="118" r="108" fill="#fbbf24" opacity="0.14" />
          <circle cx="200" cy="118" r="76" fill="#38bdf8" opacity="0.14" />
          {/* Lengkungan gerbang kampus / karier */}
          <path d="M98,236 L98,128 A102,102 0 0,1 302,128 L302,236" fill="none" stroke="#fcd34d" strokeWidth="3" opacity="0.45" />
          {/* Surat resmi putih */}
          <g transform="translate(122,52)">
            <rect x="0" y="0" width="130" height="162" rx="10" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.5" />
            <rect x="16" y="16" width="98" height="10" rx="3" fill="#1e3a8a" opacity="0.9" />
            <line x1="16" y1="34" x2="114" y2="34" stroke="#f59e0b" strokeWidth="2" />
            <rect x="16" y="48" width="60" height="6" rx="3" fill="#64748b" opacity="0.7" />
            <rect x="16" y="64" width="96" height="5" rx="2.5" fill="#94a3b8" opacity="0.6" />
            <rect x="16" y="75" width="92" height="5" rx="2.5" fill="#94a3b8" opacity="0.6" />
            <rect x="16" y="86" width="76" height="5" rx="2.5" fill="#94a3b8" opacity="0.6" />
            <rect x="16" y="102" width="96" height="5" rx="2.5" fill="#94a3b8" opacity="0.6" />
            <rect x="16" y="113" width="68" height="5" rx="2.5" fill="#94a3b8" opacity="0.6" />
            {/* Segel cek validasi */}
            <circle cx="98" cy="138" r="14" fill="#059669" />
            <path d="M91,138 L96,143 L105,133" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Amplop resmi & toga simbol pendidikan */}
          <g transform="translate(228,118)">
            <rect x="0" y="24" width="98" height="64" rx="8" fill="#0284c7" stroke="#e0f2fe" strokeWidth="2" />
            <path d="M2,26 L49,60 L96,26" fill="none" stroke="#e0f2fe" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="49" cy="59" r="9" fill="#fbbf24" />
          </g>
          {/* Toga lulusan */}
          <g transform="translate(78,108)">
            <polygon points="0,12 36,-4 72,12 36,28" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
            <path d="M16,20 L16,38 Q36,48 56,38 L56,20" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
            <line x1="68" y1="13" x2="68" y2="38" stroke="#fbbf24" strokeWidth="2.2" />
            <circle cx="68" cy="40" r="3.5" fill="#fbbf24" />
          </g>
          {/* Pena tinta */}
          <g transform="translate(288,52) rotate(28)">
            <rect x="-5" y="0" width="10" height="58" rx="3" fill="#f59e0b" />
            <polygon points="-5,58 5,58 0,74" fill="#fef3c7" />
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="9.2" fontWeight="700" textAnchor="middle">
            <rect x="28" y="258" width="104" height="22" rx="11" fill="#dbeafe" />
            <text x="80" y="273" fill="#1e3a8a">SURAT RESMI</text>
            <rect x="148" y="258" width="104" height="22" rx="11" fill="#fef3c7" />
            <text x="200" y="273" fill="#92400e">PENDIDIKAN</text>
            <rect x="268" y="258" width="104" height="22" rx="11" fill="#d1fae5" />
            <text x="320" y="273" fill="#065f46">KARIER</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'bindo_xii_ganjil_rev2') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="rev2Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="55%" stopColor="#115e59" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#rev2Bg)" />
          <circle cx="88" cy="70" r="82" fill="#34d399" opacity="0.14" />
          <circle cx="322" cy="96" r="96" fill="#38bdf8" opacity="0.14" />
          {/* Lembar artikel ilmiah terbuka */}
          <g transform="translate(64,52)">
            <rect x="0" y="0" width="132" height="164" rx="8" fill="#f0fdfa" stroke="#2dd4bf" strokeWidth="2.5" />
            <rect x="132" y="0" width="132" height="164" rx="8" fill="#ffffff" stroke="#2dd4bf" strokeWidth="2.5" />
            <line x1="132" y1="0" x2="132" y2="164" stroke="#0d9488" strokeWidth="3" />
            {/* Kolom kiri: Judul, Abstrak, Metodologi */}
            <rect x="16" y="18" width="100" height="10" rx="3" fill="#0f766e" />
            <rect x="16" y="36" width="84" height="5" rx="2.5" fill="#99f6e4" />
            <rect x="16" y="48" width="98" height="5" rx="2.5" fill="#94a3b8" opacity="0.65" />
            <rect x="16" y="59" width="92" height="5" rx="2.5" fill="#94a3b8" opacity="0.65" />
            <rect x="16" y="70" width="76" height="5" rx="2.5" fill="#94a3b8" opacity="0.65" />
            <rect x="16" y="92" width="98" height="44" rx="6" fill="#ccfbf1" />
            {/* Mini chart di halaman kiri */}
            <rect x="28" y="116" width="12" height="14" rx="2" fill="#0d9488" />
            <rect x="46" y="106" width="12" height="24" rx="2" fill="#0284c7" />
            <rect x="64" y="110" width="12" height="20" rx="2" fill="#f59e0b" />
            <rect x="82" y="99" width="12" height="31" rx="2" fill="#059669" />
            {/* Kolom kanan: Grafik garis & teks */}
            <polyline points="150,74 174,56 198,64 222,38 246,44" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="150" cy="74" r="3.5" fill="#0f766e" />
            <circle cx="174" cy="56" r="3.5" fill="#0f766e" />
            <circle cx="198" cy="64" r="3.5" fill="#0f766e" />
            <circle cx="222" cy="38" r="3.5" fill="#f59e0b" />
            <circle cx="246" cy="44" r="3.5" fill="#059669" />
            <rect x="150" y="94" width="96" height="5" rx="2.5" fill="#94a3b8" opacity="0.65" />
            <rect x="150" y="105" width="90" height="5" rx="2.5" fill="#94a3b8" opacity="0.65" />
            <rect x="150" y="116" width="76" height="5" rx="2.5" fill="#94a3b8" opacity="0.65" />
            <rect x="150" y="132" width="60" height="8" rx="4" fill="#fef3c7" />
          </g>
          {/* Kaca pembesar penelitian */}
          <g transform="translate(292,158)">
            <circle cx="0" cy="0" r="32" fill="#38bdf8" opacity="0.24" stroke="#fbbf24" strokeWidth="5" />
            <line x1="23" y1="23" x2="48" y2="48" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
          </g>
          {/* Aksen daun riset */}
          <path d="M52,190 C32,168 38,136 62,130 C64,154 66,174 52,190 Z" fill="#34d399" opacity="0.85" />
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#2dd4bf" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="9.2" fontWeight="700" textAnchor="middle">
            <rect x="28" y="258" width="104" height="22" rx="11" fill="#d1fae5" />
            <text x="80" y="273" fill="#065f46">OBSERVASI</text>
            <rect x="148" y="258" width="104" height="22" rx="11" fill="#e0f2fe" />
            <text x="200" y="273" fill="#0369a1">PENELITIAN</text>
            <rect x="268" y="258" width="104" height="22" rx="11" fill="#fef3c7" />
            <text x="320" y="273" fill="#92400e">ARTIKEL ILMIAH</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_x_ganjil_bab3') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-amber-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiBab3Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="55%" stopColor="#115e59" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiBab3Bg)" />
          <circle cx="200" cy="118" r="102" fill="#fcd34d" opacity="0.13" />
          {/* Lengkung gerbang geometris */}
          <path d="M90,236 L90,126 Q200,12 310,126 L310,236" fill="none" stroke="#fbbf24" strokeWidth="2.5" opacity="0.5" />
          {/* Lentera keikhlasan di tengah */}
          <line x1="200" y1="0" x2="200" y2="52" stroke="#fde68a" strokeWidth="2.5" />
          <g transform="translate(200,98)">
            <polygon points="0,-44 26,-16 20,30 -20,30 -26,-16" fill="#0f766e" stroke="#fbbf24" strokeWidth="2.5" />
            <ellipse cx="0" cy="-2" rx="11" ry="18" fill="#fef3c7" opacity="0.95" />
            <circle cx="0" cy="2" r="6" fill="#f59e0b" />
            <path d="M-24,32 L24,32 L14,42 L-14,42 Z" fill="#d97706" />
          </g>
          {/* Timbangan keseimbangan hati */}
          <g transform="translate(200,168)">
            <line x1="-88" y1="0" x2="88" y2="0" stroke="#fde68a" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="0" y2="68" stroke="#fde68a" strokeWidth="3.5" />
            <rect x="-32" y="64" width="64" height="8" rx="4" fill="#fbbf24" />
            <path d="M-88,0 L-108,34 L-68,34 Z" fill="#10b981" opacity="0.8" stroke="#fef3c7" strokeWidth="1.5" />
            <path d="M88,0 L68,34 L108,34 Z" fill="#f59e0b" opacity="0.8" stroke="#fef3c7" strokeWidth="1.5" />
          </g>
          {/* Aksen bintang delapan sudut */}
          <circle cx="76" cy="70" r="3" fill="#fde68a" />
          <circle cx="324" cy="76" r="3" fill="#fde68a" />
          <circle cx="102" cy="112" r="2" fill="#a7f3d0" />
          <circle cx="298" cy="116" r="2" fill="#a7f3d0" />
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="9.2" fontWeight="700" textAnchor="middle">
            <rect x="28" y="258" width="104" height="22" rx="11" fill="#d1fae5" />
            <text x="80" y="273" fill="#065f46">SEDERHANA</text>
            <rect x="148" y="258" width="104" height="22" rx="11" fill="#fef3c7" />
            <text x="200" y="273" fill="#92400e">IKHLAS</text>
            <rect x="268" y="258" width="104" height="22" rx="11" fill="#ccfbf1" />
            <text x="320" y="273" fill="#115e59">TAWADHU</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_x_ganjil_bab5') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-amber-900 to-emerald-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiBab5Sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="52%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiBab5Sky)" />
          {/* Matahari senja & bulan sabit tipis */}
          <circle cx="290" cy="116" r="38" fill="#fef3c7" opacity="0.88" />
          <path d="M84,48 A20,20 0 1,0 108,74 A15,15 0 1,1 84,48 Z" fill="#fef3c7" opacity="0.9" />
          {/* Awan batik lembut */}
          <path d="M24,90 Q60,64 98,86 Q128,70 156,90" fill="none" stroke="#fde68a" strokeWidth="3" opacity="0.45" />
          {/* Laut Nusantara */}
          <rect x="0" y="176" width="400" height="66" fill="#0f766e" />
          <path d="M0,192 Q60,184 120,192 T240,192 T360,192 T400,192" fill="none" stroke="#99f6e4" strokeWidth="2" opacity="0.55" />
          <path d="M0,214 Q50,206 100,214 T200,214 T300,214 T400,214" fill="none" stroke="#fde68a" strokeWidth="1.5" opacity="0.45" />
          {/* Siluet Pulau & Masjid Atap Tumpang */}
          <path d="M196,178 Q290,148 400,168 L400,182 L196,182 Z" fill="#064e3b" />
          <g transform="translate(274,116)">
            <rect x="-44" y="34" width="88" height="28" fill="#78350f" />
            <polygon points="-58,34 0,12 58,34" fill="#92400e" />
            <polygon points="-40,18 0,-4 40,18" fill="#b45309" />
            <polygon points="-22,2 0,-18 22,2" fill="#d97706" />
            <circle cx="0" cy="-22" r="4" fill="#fde68a" />
            <rect x="-10" y="42" width="20" height="20" fill="#fde68a" opacity="0.85" />
          </g>
          {/* Perahu Pinisi niaga */}
          <g transform="translate(106,154)">
            <path d="M-54,26 L54,26 L40,42 L-38,42 Z" fill="#451a03" />
            <line x1="-14" y1="26" x2="-14" y2="-36" stroke="#fde68a" strokeWidth="3" />
            <line x1="18" y1="26" x2="18" y2="-24" stroke="#fde68a" strokeWidth="3" />
            <polygon points="-14,-34 -50,20 -14,20" fill="#fffbeb" opacity="0.92" />
            <polygon points="-12,-30 14,18 -12,18" fill="#fef3c7" opacity="0.88" />
            <polygon points="18,-22 50,20 18,20" fill="#fde68a" opacity="0.85" />
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="9.2" fontWeight="700" textAnchor="middle">
            <rect x="28" y="258" width="104" height="22" rx="11" fill="#fef3c7" />
            <text x="80" y="273" fill="#92400e">NIAGA</text>
            <rect x="148" y="258" width="104" height="22" rx="11" fill="#d1fae5" />
            <text x="200" y="273" fill="#065f46">PESANTREN</text>
            <rect x="268" y="258" width="104" height="22" rx="11" fill="#ccfbf1" />
            <text x="320" y="273" fill="#115e59">BUDAYA</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_x_genap_bab6') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-sky-950 to-emerald-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiBab6Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#0c4a6e" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiBab6Bg)" />
          <circle cx="200" cy="116" r="106" fill="#38bdf8" opacity="0.14" />
          {/* Perisai pelindung kehormatan */}
          <g transform="translate(200,118)">
            <path
              d="M0,-76 L68,-48 L60,22 C54,60 28,82 0,94 C-28,82 -54,60 -60,22 L-68,-48 Z"
              fill="#0f766e"
              stroke="#fbbf24"
              strokeWidth="4"
            />
            <path
              d="M0,-58 L50,-36 L44,18 C40,46 20,64 0,74 C-20,64 -40,46 -44,18 L-50,-36 Z"
              fill="#064e3b"
              stroke="#5eead4"
              strokeWidth="2"
            />
            {/* Bulan & bintang keteguhan */}
            <path d="M-4,-28 A26,26 0 1,0 24,18 A20,20 0 1,1 -4,-28 Z" fill="#fef3c7" />
            <circle cx="14" cy="-8" r="5" fill="#fbbf24" />
            {/* Buku & tunas positif */}
            <rect x="-26" y="28" width="52" height="10" rx="5" fill="#e0f2fe" />
          </g>
          {/* Daun zaitun kanan kiri */}
          <path d="M104,174 Q74,142 82,92" fill="none" stroke="#6ee7b7" strokeWidth="3" opacity="0.7" />
          <path d="M296,174 Q326,142 318,92" fill="none" stroke="#6ee7b7" strokeWidth="3" opacity="0.7" />
          <circle cx="80" cy="112" r="6" fill="#34d399" opacity="0.85" />
          <circle cx="78" cy="136" r="6" fill="#34d399" opacity="0.85" />
          <circle cx="320" cy="112" r="6" fill="#34d399" opacity="0.85" />
          <circle cx="322" cy="136" r="6" fill="#34d399" opacity="0.85" />
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#34d399" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="9.2" fontWeight="700" textAnchor="middle">
            <rect x="28" y="258" width="104" height="22" rx="11" fill="#e0f2fe" />
            <text x="80" y="273" fill="#0369a1">KEHORMATAN</text>
            <rect x="148" y="258" width="104" height="22" rx="11" fill="#d1fae5" />
            <text x="200" y="273" fill="#065f46">PERISAI DIRI</text>
            <rect x="268" y="258" width="104" height="22" rx="11" fill="#fef3c7" />
            <text x="320" y="273" fill="#92400e">PRESTASI</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_x_genap_bab8') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-teal-950 via-emerald-900 to-slate-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiBab8Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#134e4a" />
              <stop offset="55%" stopColor="#065f46" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiBab8Bg)" />
          {/* Cakram kompas akhlak mahmudah */}
          <g transform="translate(200,122)">
            <circle cx="0" cy="0" r="82" fill="#0f766e" opacity="0.55" stroke="#fcd34d" strokeWidth="3" />
            <circle cx="0" cy="0" r="64" fill="none" stroke="#99f6e4" strokeWidth="1.5" strokeDasharray="6 4" />
            {/* Bintang kompas 4 arah */}
            <polygon points="0,-56 12,-12 56,0 12,12 0,56 -12,12 -56,0 -12,-12" fill="#fbbf24" />
            <polygon points="0,-38 8,-8 38,0 8,8 0,38 -8,8 -38,0 -8,-8" fill="#fef3c7" />
            <circle cx="0" cy="0" r="14" fill="#064e3b" stroke="#fbbf24" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="5" fill="#34d399" />
          </g>
          {/* Bunga kebaikan di kanan kiri */}
          <g transform="translate(76,162)">
            <circle cx="0" cy="0" r="18" fill="#5eead4" opacity="0.25" />
            <path d="M0,18 C-16,4 -14,-18 0,-22 C14,-18 16,4 0,18 Z" fill="#6ee7b7" />
            <circle cx="0" cy="-2" r="5" fill="#fef3c7" />
          </g>
          <g transform="translate(324,162)">
            <circle cx="0" cy="0" r="18" fill="#fcd34d" opacity="0.25" />
            <path d="M0,18 C-16,4 -14,-18 0,-22 C14,-18 16,4 0,18 Z" fill="#fbbf24" />
            <circle cx="0" cy="-2" r="5" fill="#fffbeb" />
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="9.2" fontWeight="700" textAnchor="middle">
            <rect x="28" y="258" width="104" height="22" rx="11" fill="#ccfbf1" />
            <text x="80" y="273" fill="#115e59">KONTROL DIRI</text>
            <rect x="148" y="258" width="104" height="22" rx="11" fill="#fef3c7" />
            <text x="200" y="273" fill="#92400e">SYAJA&apos;AH</text>
            <rect x="268" y="258" width="104" height="22" rx="11" fill="#d1fae5" />
            <text x="320" y="273" fill="#065f46">ADIL</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_xi_ganjil_bab2') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiXiBab2Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="55%" stopColor="#115e59" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="paiXiBab2Gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiXiBab2Bg)" />
          {/* Lengkungan mihrab geometris */}
          <path d="M90,242 L90,115 Q90,34 200,22 Q310,34 310,115 L310,242 Z" fill="#065f46" opacity="0.5" stroke="#fbbf24" strokeWidth="2.5" />
          <path d="M108,242 L108,122 Q108,52 200,40 Q292,52 292,122 L292,242 Z" fill="none" stroke="#99f6e4" strokeWidth="1" strokeDasharray="5 4" opacity="0.65" />
          {/* 4 Cabang pohon iman bercahaya */}
          <g transform="translate(200,130)">
            <circle cx="0" cy="0" r="64" fill="#0d9488" opacity="0.22" />
            {/* Pusat perisai iman */}
            <path d="M0,-44 L36,-28 L30,18 L0,44 L-30,18 L-36,-28 Z" fill="#047857" stroke="url(#paiXiBab2Gold)" strokeWidth="3" />
            <path d="M0,-30 L24,-19 L20,12 L0,30 L-20,12 L-24,-19 Z" fill="#0f766e" stroke="#fef3c7" strokeWidth="1.2" opacity="0.9" />
            {/* Bintang delapan sudut di tengah */}
            <polygon points="0,-20 6,-6 20,0 6,6 0,20 -6,6 -20,0 -6,-6" fill="#fbbf24" />
            <circle cx="0" cy="0" r="6" fill="#fef3c7" />
          </g>
          {/* 4 Medali kecil melambangkan Janji, Syukur, Lisan, Aib */}
          <g>
            <circle cx="118" cy="94" r="17" fill="#0f766e" stroke="#fbbf24" strokeWidth="2" />
            <path d="M111,94 L116,99 L126,88" fill="none" stroke="#fef3c7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="282" cy="94" r="17" fill="#0f766e" stroke="#fbbf24" strokeWidth="2" />
            <path d="M275,98 C275,90 289,90 289,98 M282,85 L282,91" fill="none" stroke="#fef3c7" strokeWidth="2" strokeLinecap="round" />
            <circle cx="118" cy="176" r="17" fill="#0f766e" stroke="#5eead4" strokeWidth="2" />
            <rect x="110" y="170" width="16" height="10" rx="5" fill="#fef3c7" />
            <circle cx="282" cy="176" r="17" fill="#0f766e" stroke="#5eead4" strokeWidth="2" />
            <path d="M274,176 Q282,166 290,176 Q282,186 274,176 Z" fill="none" stroke="#fef3c7" strokeWidth="2" />
            <line x1="274" y1="183" x2="290" y2="169" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.8" fontWeight="700" textAnchor="middle">
            <rect x="18" y="258" width="84" height="22" rx="11" fill="#d1fae5" />
            <text x="60" y="273" fill="#065f46">JANJI</text>
            <rect x="111" y="258" width="84" height="22" rx="11" fill="#fef3c7" />
            <text x="153" y="273" fill="#92400e">SYUKUR</text>
            <rect x="205" y="258" width="84" height="22" rx="11" fill="#ccfbf1" />
            <text x="247" y="273" fill="#115e59">LISAN</text>
            <rect x="298" y="258" width="84" height="22" rx="11" fill="#e0f2fe" />
            <text x="340" y="273" fill="#075985">TUTUP AIB</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_xi_ganjil_bab3') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-indigo-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiXiBab3Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#134e4a" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiXiBab3Bg)" />
          {/* Cincin pelindung generasi muda */}
          <circle cx="200" cy="124" r="90" fill="none" stroke="#34d399" strokeWidth="1.5" opacity="0.3" strokeDasharray="7 5" />
          <circle cx="200" cy="124" r="72" fill="#0f766e" opacity="0.28" stroke="#6ee7b7" strokeWidth="2" />
          {/* Perisai utama perlindungan diri */}
          <g transform="translate(200,124)">
            <path d="M0,-58 L48,-36 L40,22 L0,56 L-40,22 L-48,-36 Z" fill="#064e3b" stroke="#fbbf24" strokeWidth="3.2" />
            <path d="M0,-44 L36,-27 L30,16 L0,42 L-30,16 L-36,-27 Z" fill="#115e59" stroke="#99f6e4" strokeWidth="1.2" opacity="0.9" />
            {/* Siluet tangan damai & daun kehidupan */}
            <path d="M0,22 C-22,12 -22,-18 0,-28 C22,-18 22,12 0,22 Z" fill="#34d399" />
            <path d="M0,22 L0,-24" stroke="#064e3b" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M0,6 L-11,-4 M0,-4 L11,-14" stroke="#064e3b" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Lencana peringatan terlarang kanan kiri */}
          <g transform="translate(76,124)">
            <circle cx="0" cy="0" r="24" fill="#1e293b" stroke="#f87171" strokeWidth="3" />
            <line x1="-14" y1="14" x2="14" y2="-14" stroke="#f87171" strokeWidth="3" strokeLinecap="round" />
            <path d="M-8,-6 L8,6 M8,-6 L-8,6" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g transform="translate(324,124)">
            <circle cx="0" cy="0" r="24" fill="#1e293b" stroke="#fb923c" strokeWidth="3" />
            <line x1="-14" y1="14" x2="14" y2="-14" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
            <rect x="-5" y="-10" width="10" height="20" rx="3" fill="none" stroke="#fed7aa" strokeWidth="2" />
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#34d399" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.8" fontWeight="700" textAnchor="middle">
            <rect x="20" y="258" width="110" height="22" rx="11" fill="#d1fae5" />
            <text x="75" y="273" fill="#065f46">ANTI TAWURAN</text>
            <rect x="145" y="258" width="110" height="22" rx="11" fill="#fee2e2" />
            <text x="200" y="273" fill="#991b1b">TOLAK MIRAS</text>
            <rect x="270" y="258" width="110" height="22" rx="11" fill="#fef3c7" />
            <text x="325" y="273" fill="#92400e">BEBAS NARKOBA</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_xi_genap_bab7') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-indigo-950 via-teal-900 to-emerald-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiXiBab7Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="52%" stopColor="#115e59" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiXiBab7Bg)" />
          {/* Lentera cahaya keikhlasan & kehormatan */}
          <g transform="translate(200,118)">
            <circle cx="0" cy="0" r="82" fill="#fbbf24" opacity="0.12" />
            <circle cx="0" cy="0" r="58" fill="#5eead4" opacity="0.14" />
            {/* Gantungan lentera */}
            <line x1="0" y1="-98" x2="0" y2="-62" stroke="#fbbf24" strokeWidth="2.5" />
            {/* Atap kubah lentera */}
            <path d="M-24,-40 Q0,-68 24,-40 Z" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.5" />
            {/* Badan kaca lentera */}
            <polygon points="-28,-40 28,-40 20,24 -20,24" fill="#fef3c7" opacity="0.92" stroke="#d97706" strokeWidth="2.5" />
            <line x1="-10" y1="-40" x2="-7" y2="24" stroke="#b45309" strokeWidth="1.5" />
            <line x1="10" y1="-40" x2="7" y2="24" stroke="#b45309" strokeWidth="1.5" />
            {/* Api / sinar hati */}
            <path d="M0,-22 C10,-8 10,8 0,14 C-10,8 -10,-8 0,-22 Z" fill="#f59e0b" />
            <circle cx="0" cy="-2" r="4.5" fill="#fffbeb" />
            {/* Kaki lentera */}
            <rect x="-24" y="24" width="48" height="8" rx="3" fill="#d97706" />
          </g>
          {/* Bulan sabit & bintang lembut */}
          <g transform="translate(76,78)">
            <path d="M12,-18 A20,20 0 1,0 12,18 A15,15 0 1,1 12,-18 Z" fill="#fde68a" />
          </g>
          <g fill="#fef3c7" opacity="0.85">
            <circle cx="318" cy="64" r="3" />
            <circle cx="338" cy="88" r="2" />
            <circle cx="298" cy="96" r="2.2" />
            <circle cx="62" cy="142" r="2" />
          </g>
          {/* Gelombang ornament geometris */}
          <path d="M0,214 Q100,196 200,214 T400,214 L400,242 L0,242 Z" fill="#064e3b" opacity="0.7" />
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.8" fontWeight="700" textAnchor="middle">
            <rect x="18" y="258" width="84" height="22" rx="11" fill="#e0e7ff" />
            <text x="60" y="273" fill="#3730a3">MURU&apos;AH</text>
            <rect x="111" y="258" width="84" height="22" rx="11" fill="#fef3c7" />
            <text x="153" y="273" fill="#92400e">IKHLAS</text>
            <rect x="205" y="258" width="84" height="22" rx="11" fill="#ccfbf1" />
            <text x="247" y="273" fill="#115e59">MALU</text>
            <rect x="298" y="258" width="84" height="22" rx="11" fill="#d1fae5" />
            <text x="340" y="273" fill="#065f46">ZUHUD</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_xi_genap_bab9') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-rose-950 via-amber-950 to-emerald-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiXiBab9Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4c0519" />
              <stop offset="52%" stopColor="#065f46" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiXiBab9Bg)" />
          {/* Bingkai gerbang sakinah */}
          <path d="M68,242 L68,108 Q68,28 200,18 Q332,28 332,108 L332,242 Z" fill="none" stroke="#fde68a" strokeWidth="2" opacity="0.55" />
          {/* Dua cincin bertaut melambangkan mitsaqan ghalizha */}
          <g transform="translate(200,126)">
            <circle cx="-30" cy="0" r="46" fill="none" stroke="#fbbf24" strokeWidth="9" />
            <circle cx="-30" cy="0" r="46" fill="none" stroke="#fef3c7" strokeWidth="2" />
            <circle cx="30" cy="0" r="46" fill="none" stroke="#34d399" strokeWidth="9" />
            <circle cx="30" cy="0" r="46" fill="none" stroke="#d1fae5" strokeWidth="2" />
            {/* Hati di titik pertemuan */}
            <path d="M0,18 C-16,4 -16,-14 -6,-18 C-1,-20 0,-12 0,-10 C0,-12 1,-20 6,-18 C16,-14 16,4 0,18 Z" fill="#fda4af" stroke="#fff1f2" strokeWidth="1.5" />
          </g>
          {/* Ornamen bunga melati kanan kiri */}
          <g transform="translate(96,178)" fill="#fef3c7" opacity="0.8">
            <circle cx="0" cy="-7" r="5" />
            <circle cx="7" cy="0" r="5" />
            <circle cx="0" cy="7" r="5" />
            <circle cx="-7" cy="0" r="5" />
            <circle cx="0" cy="0" r="3.5" fill="#fbbf24" />
          </g>
          <g transform="translate(304,178)" fill="#fef3c7" opacity="0.8">
            <circle cx="0" cy="-7" r="5" />
            <circle cx="7" cy="0" r="5" />
            <circle cx="0" cy="7" r="5" />
            <circle cx="-7" cy="0" r="5" />
            <circle cx="0" cy="0" r="3.5" fill="#fbbf24" />
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.8" fontWeight="700" textAnchor="middle">
            <rect x="20" y="258" width="110" height="22" rx="11" fill="#d1fae5" />
            <text x="75" y="273" fill="#065f46">SAKINAH</text>
            <rect x="145" y="258" width="110" height="22" rx="11" fill="#ffe4e6" />
            <text x="200" y="273" fill="#9f1239">MAWADDAH</text>
            <rect x="270" y="258" width="110" height="22" rx="11" fill="#fef3c7" />
            <text x="325" y="273" fill="#92400e">WA RAHMAH</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_xii_ganjil_bab2') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-cyan-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiXiiBab2Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="55%" stopColor="#0f766e" />
              <stop offset="100%" stopColor="#083344" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiXiiBab2Bg)" />
          {/* 3 Lingkaran konsentris: Iman, Islam, Ihsan */}
          <g transform="translate(200,122)">
            <circle cx="0" cy="0" r="88" fill="#14b8a6" opacity="0.22" stroke="#99f6e4" strokeWidth="2" />
            <circle cx="0" cy="0" r="62" fill="#059669" opacity="0.45" stroke="#fde68a" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="36" fill="#064e3b" stroke="#fbbf24" strokeWidth="3" />
            {/* Bintang bercahaya pusat ihsan */}
            <polygon points="0,-24 6,-6 24,0 6,6 0,24 -6,6 -24,0 -6,-6" fill="#fbbf24" />
            <circle cx="0" cy="0" r="6" fill="#fef3c7" />
          </g>
          {/* Daun pertumbuhan kiri & kanan */}
          <g transform="translate(76,174)">
            <path d="M0,26 Q-18,0 -8,-24 Q14,-8 0,26 Z" fill="#6ee7b7" opacity="0.85" />
            <path d="M0,26 Q18,8 22,-10 Q2,-2 0,26 Z" fill="#34d399" opacity="0.7" />
          </g>
          <g transform="translate(324,174)">
            <path d="M0,26 Q18,0 8,-24 Q-14,-8 0,26 Z" fill="#6ee7b7" opacity="0.85" />
            <path d="M0,26 Q-18,8 -22,-10 Q-2,-2 0,26 Z" fill="#34d399" opacity="0.7" />
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="9.2" fontWeight="700" textAnchor="middle">
            <rect x="24" y="258" width="106" height="22" rx="11" fill="#d1fae5" />
            <text x="77" y="273" fill="#065f46">IMAN</text>
            <rect x="147" y="258" width="106" height="22" rx="11" fill="#ccfbf1" />
            <text x="200" y="273" fill="#115e59">ISLAM</text>
            <rect x="270" y="258" width="106" height="22" rx="11" fill="#fef3c7" />
            <text x="323" y="273" fill="#92400e">IHSAN</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_xii_ganjil_bab3') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiXiiBab3Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#134e4a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiXiiBab3Bg)" />
          {/* Cermin hati kejujuran (kontras batu keras vs cahaya lembut) */}
          <g transform="translate(200,124)">
            <circle cx="0" cy="0" r="84" fill="#0f766e" opacity="0.2" stroke="#5eead4" strokeWidth="1.5" strokeDasharray="6 4" />
            {/* Hati bercahaya di tengah */}
            <path d="M0,48 C-56,12 -58,-38 -24,-48 C-4,-54 0,-30 0,-26 C0,-30 4,-54 24,-48 C58,-38 56,12 0,48 Z" fill="#065f46" stroke="#fbbf24" strokeWidth="3.2" />
            <path d="M0,32 C-36,6 -36,-26 -16,-32 C-2,-36 0,-20 0,-18 C0,-20 2,-36 16,-32 C36,-26 36,6 0,32 Z" fill="#34d399" opacity="0.88" />
            {/* Percik cahaya ketulusan */}
            <circle cx="-12" cy="-14" r="5" fill="#fef3c7" />
            <path d="M0,18 L0,-2" stroke="#064e3b" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M0,8 L9,-1 M0,4 L-9,-4" stroke="#064e3b" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* Sinar diagonal penembus kabut */}
          <line x1="64" y1="30" x2="112" y2="78" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <line x1="336" y1="30" x2="288" y2="78" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <circle cx="64" cy="186" r="14" fill="#334155" opacity="0.6" stroke="#94a3b8" strokeWidth="1.5" />
          <circle cx="336" cy="186" r="14" fill="#334155" opacity="0.6" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#34d399" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.8" fontWeight="700" textAnchor="middle">
            <rect x="20" y="258" width="110" height="22" rx="11" fill="#d1fae5" />
            <text x="75" y="273" fill="#065f46">JUJUR</text>
            <rect x="145" y="258" width="110" height="22" rx="11" fill="#fef3c7" />
            <text x="200" y="273" fill="#92400e">AMANAH</text>
            <rect x="270" y="258" width="110" height="22" rx="11" fill="#ccfbf1" />
            <text x="325" y="273" fill="#115e59">LEMBUT HATI</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_xii_genap_bab7') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiXiiBab7Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="52%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#134e4a" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiXiiBab7Bg)" />
          {/* Orbit bintang geometri rasional ilmu kalam */}
          <g transform="translate(200,122)">
            <ellipse cx="0" cy="0" rx="108" ry="42" fill="none" stroke="#818cf8" strokeWidth="1.5" opacity="0.55" transform="rotate(-22)" />
            <ellipse cx="0" cy="0" rx="108" ry="42" fill="none" stroke="#5eead4" strokeWidth="1.5" opacity="0.55" transform="rotate(22)" />
            {/* Rub el Hizb (bintang 8 sudut klasik) */}
            <rect x="-38" y="-38" width="76" height="76" fill="#0f766e" opacity="0.7" stroke="#fbbf24" strokeWidth="2.5" />
            <rect x="-38" y="-38" width="76" height="76" fill="#1e1b4b" opacity="0.6" stroke="#fde68a" strokeWidth="2.5" transform="rotate(45)" />
            {/* Kitab terbuka di pusat */}
            <path d="M0,12 L-22,4 L-22,-18 L0,-10 L22,-18 L22,4 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
            <line x1="0" y1="-10" x2="0" y2="12" stroke="#b45309" strokeWidth="1.8" />
            <circle cx="0" cy="-26" r="5" fill="#fbbf24" />
          </g>
          {/* Node bintang kecil */}
          <g fill="#fef3c7">
            <circle cx="96" cy="78" r="3.5" />
            <circle cx="304" cy="78" r="3.5" />
            <circle cx="92" cy="168" r="3" />
            <circle cx="308" cy="168" r="3" />
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.6" fontWeight="700" textAnchor="middle">
            <rect x="16" y="258" width="86" height="22" rx="11" fill="#e0e7ff" />
            <text x="59" y="273" fill="#3730a3">ILAHIYAT</text>
            <rect x="110" y="258" width="86" height="22" rx="11" fill="#fef3c7" />
            <text x="153" y="273" fill="#92400e">NUBUWAT</text>
            <rect x="204" y="258" width="86" height="22" rx="11" fill="#ccfbf1" />
            <text x="247" y="273" fill="#115e59">RUHANIYAT</text>
            <rect x="298" y="258" width="86" height="22" rx="11" fill="#d1fae5" />
            <text x="341" y="273" fill="#065f46">SAM&apos;IYAT</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pai_xii_genap_bab9') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-950 to-amber-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="paiXiiBab9Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="55%" stopColor="#115e59" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#paiXiiBab9Bg)" />
          {/* Tiga pilar gerbang ijtihad & pena qalam */}
          <path d="M58,242 L58,108 Q58,32 200,20 Q342,32 342,108 L342,242 Z" fill="none" stroke="#fde68a" strokeWidth="2" opacity="0.5" />
          {/* Kitab terbuka bercahaya & pena */}
          <g transform="translate(200,144)">
            {/* Sinar gagasan di atas kitab */}
            <circle cx="0" cy="-54" r="24" fill="#fbbf24" opacity="0.22" />
            <path d="M0,-82 L0,-66 M-24,-70 L-14,-58 M24,-70 L14,-58" stroke="#fef3c7" strokeWidth="2.5" strokeLinecap="round" />
            {/* Pena klasik (qalam) */}
            <path d="M0,-62 L10,-28 L0,-14 L-10,-28 Z" fill="#fbbf24" stroke="#fef3c7" strokeWidth="1.5" />
            <line x1="0" y1="-44" x2="0" y2="-16" stroke="#78350f" strokeWidth="1.8" />
            {/* Halaman kitab kiri & kanan */}
            <path d="M0,48 Q-44,32 -86,44 L-86,-12 Q-44,-22 0,-6 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
            <path d="M0,48 Q44,32 86,44 L86,-12 Q44,-22 0,-6 Z" fill="#fffbeb" stroke="#b45309" strokeWidth="2" />
            <line x1="0" y1="-6" x2="0" y2="48" stroke="#92400e" strokeWidth="2.5" />
            {/* Garis teks halaman */}
            <g stroke="#d97706" strokeWidth="1.8" opacity="0.6" strokeLinecap="round">
              <line x1="-68" y1="6" x2="-18" y2="10" />
              <line x1="-68" y1="18" x2="-18" y2="22" />
              <line x1="-68" y1="30" x2="-28" y2="33" />
              <line x1="18" y1="10" x2="68" y2="6" />
              <line x1="18" y1="22" x2="68" y2="18" />
              <line x1="28" y1="33" x2="68" y2="30" />
            </g>
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.8" fontWeight="700" textAnchor="middle">
            <rect x="20" y="258" width="106" height="22" rx="11" fill="#fef3c7" />
            <text x="73" y="273" fill="#92400e">IJMA&apos;</text>
            <rect x="147" y="258" width="106" height="22" rx="11" fill="#ccfbf1" />
            <text x="200" y="273" fill="#115e59">QIYAS</text>
            <rect x="274" y="258" width="106" height="22" rx="11" fill="#d1fae5" />
            <text x="327" y="273" fill="#065f46">MASLAHAH</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'pkn_x_ganjil_bab2') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-rose-950 via-slate-900 to-emerald-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="pknXBab2Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#881337" />
              <stop offset="52%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#pknXBab2Bg)" />
          {/* Perisai lima sila & bintang keemasan */}
          <g transform="translate(200,124)">
            <circle cx="0" cy="0" r="88" fill="#fbbf24" opacity="0.14" />
            <circle cx="0" cy="0" r="72" fill="none" stroke="#fde68a" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.65" />
            {/* Lima pilar melingkar kecil */}
            <circle cx="0" cy="-70" r="7" fill="#fbbf24" />
            <circle cx="67" cy="-22" r="7" fill="#fda4af" />
            <circle cx="41" cy="57" r="7" fill="#6ee7b7" />
            <circle cx="-41" cy="57" r="7" fill="#93c5fd" />
            <circle cx="-67" cy="-22" r="7" fill="#fef3c7" />
            {/* Perisai merah putih bernuansa emas */}
            <path d="M0,-54 L46,-34 L38,24 L0,56 L-38,24 L-46,-34 Z" fill="#9f1239" stroke="#fbbf24" strokeWidth="3.2" />
            <path d="M0,-54 L46,-34 L38,24 L0,56 L0,-54 Z" fill="#065f46" opacity="0.88" />
            <line x1="0" y1="-54" x2="0" y2="56" stroke="#fbbf24" strokeWidth="1.8" />
            {/* Bintang lima sudut di tengah */}
            <polygon points="0,-28 7,-9 27,-9 11,3 17,22 0,10 -17,22 -11,3 -27,-9 -7,-9" fill="#fbbf24" stroke="#fef3c7" strokeWidth="1.2" />
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.4" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="58" y="273" fill="#92400e">TAUHID</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#ffe4e6" />
            <text x="153" y="273" fill="#9f1239">KARAMAH</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="248" y="273" fill="#065f46">UKHUWAH</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="343" y="273" fill="#075985">ADIL &amp; SYURA</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'fisika_xii_ganjil_bab2') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fisBab2Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </linearGradient>
            <pattern id="fisBab2Grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38bdf8" strokeWidth="0.5" opacity="0.16" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#fisBab2Bg)" />
          <rect width="400" height="242" fill="url(#fisBab2Grid)" />
          {/* Rangkaian DC loop utama */}
          <path d="M68,188 L68,72 L332,72 L332,188 L68,188" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinejoin="round" />
          {/* Cabang paralel tengah */}
          <line x1="200" y1="72" x2="200" y2="188" stroke="#38bdf8" strokeWidth="3" />
          {/* Baterai kiri */}
          <rect x="52" y="114" width="32" height="36" fill="#0f172a" />
          <line x1="56" y1="122" x2="80" y2="122" stroke="#fbbf24" strokeWidth="4" />
          <line x1="61" y1="132" x2="75" y2="132" stroke="#f8fafc" strokeWidth="2.5" />
          <line x1="56" y1="142" x2="80" y2="142" stroke="#fbbf24" strokeWidth="4" />
          <text x="42" y="118" fill="#fbbf24" fontFamily="sans-serif" fontSize="13" fontWeight="800">+</text>
          <text x="43" y="150" fill="#cbd5e1" fontFamily="sans-serif" fontSize="14" fontWeight="800">−</text>
          {/* Resistor R1 atas */}
          <rect x="116" y="60" width="54" height="24" fill="#0f172a" />
          <polyline points="116,72 123,62 131,82 139,62 147,82 155,62 163,82 170,72" fill="none" stroke="#fbbf24" strokeWidth="3" strokeLinejoin="round" />
          <text x="143" y="51" fill="#fde68a" fontFamily="sans-serif" fontSize="10" fontWeight="700" textAnchor="middle">R₁</text>
          {/* Resistor R2 cabang tengah */}
          <rect x="188" y="103" width="24" height="54" fill="#1e3a8a" />
          <polyline points="200,103 210,110 190,118 210,126 190,134 210,142 190,150 200,157" fill="none" stroke="#34d399" strokeWidth="3" strokeLinejoin="round" />
          <text x="224" y="134" fill="#6ee7b7" fontFamily="sans-serif" fontSize="10" fontWeight="700">R₂</text>
          {/* Resistor R3 cabang kanan */}
          <rect x="320" y="103" width="24" height="54" fill="#0c4a6e" />
          <polyline points="332,103 342,110 322,118 342,126 322,134 342,142 322,150 332,157" fill="none" stroke="#f472b6" strokeWidth="3" strokeLinejoin="round" />
          <text x="352" y="134" fill="#fbcfe8" fontFamily="sans-serif" fontSize="10" fontWeight="700">R₃</text>
          {/* Amperemeter & Voltmeter */}
          <circle cx="268" cy="72" r="17" fill="#0f172a" stroke="#fde68a" strokeWidth="2.5" />
          <text x="268" y="76" fill="#fde68a" fontFamily="sans-serif" fontSize="12" fontWeight="800" textAnchor="middle">A</text>
          <circle cx="136" cy="188" r="17" fill="#0f172a" stroke="#67e8f9" strokeWidth="2.5" />
          <text x="136" y="192" fill="#67e8f9" fontFamily="sans-serif" fontSize="12" fontWeight="800" textAnchor="middle">V</text>
          {/* Panah arus I */}
          <polygon points="104,72 92,65 92,79" fill="#fbbf24" />
          <text x="98" y="56" fill="#fbbf24" fontFamily="sans-serif" fontSize="11" fontWeight="800" textAnchor="middle">I</text>
          {/* Rumus ringkas tengah */}
          <rect x="94" y="108" width="76" height="44" rx="10" fill="#0f172a" opacity="0.86" stroke="#38bdf8" strokeWidth="1.2" />
          <text x="132" y="128" fill="#fef3c7" fontFamily="sans-serif" fontSize="13" fontWeight="800" textAnchor="middle">V = I · R</text>
          <text x="132" y="143" fill="#7dd3fc" fontFamily="sans-serif" fontSize="9" fontWeight="600" textAnchor="middle">∑I masuk = ∑I keluar</text>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#38bdf8" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="58" y="273" fill="#92400e">HUKUM OHM</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="153" y="273" fill="#075985">SERI-PARALEL</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="248" y="273" fill="#065f46">KIRCHHOFF</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#fce7f3" />
            <text x="343" y="273" fill="#9d174d">DAYA LISTRIK</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'fisika_xii_ganjil_bab4') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-teal-950 to-indigo-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fisBab4Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#042f2e" />
              <stop offset="50%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
            <pattern id="fisBab4Grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M 22 0 L 0 0 0 22" fill="none" stroke="#2dd4bf" strokeWidth="0.5" opacity="0.18" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#fisBab4Bg)" />
          <rect width="400" height="242" fill="url(#fisBab4Grid)" />
          {/* Sumbu osiloskop */}
          <line x1="22" y1="128" x2="378" y2="128" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="40" y1="28" x2="40" y2="220" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Gelombang tegangan V(t) */}
          <path
            d="M40,128 C72,40 108,40 140,128 C172,216 208,216 240,128 C272,40 308,40 340,128 C354,167 366,184 378,184"
            fill="none"
            stroke="#fbbf24"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Gelombang arus I(t) beda fase */}
          <path
            d="M40,164 C78,86 116,66 154,116 C192,166 226,192 264,142 C302,92 338,72 376,122"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.92"
          />
          {/* Label gelombang */}
          <rect x="48" y="26" width="84" height="22" rx="6" fill="#0f172a" opacity="0.82" stroke="#fbbf24" strokeWidth="1" />
          <text x="90" y="40" fill="#fde68a" fontFamily="sans-serif" fontSize="9.5" fontWeight="700" textAnchor="middle">V(t) = Vm sin ωt</text>
          <rect x="48" y="54" width="84" height="22" rx="6" fill="#0f172a" opacity="0.82" stroke="#22d3ee" strokeWidth="1" />
          <text x="90" y="68" fill="#67e8f9" fontFamily="sans-serif" fontSize="9.5" fontWeight="700" textAnchor="middle">I(t) = Im sin(ωt−φ)</text>
          {/* Inset kurva resonansi RLC */}
          <g transform="translate(260,24)">
            <rect x="0" y="0" width="122" height="72" rx="8" fill="#0f172a" opacity="0.88" stroke="#5eead4" strokeWidth="1.2" />
            <text x="61" y="15" fill="#5eead4" fontFamily="sans-serif" fontSize="8.5" fontWeight="700" textAnchor="middle">RESONANSI RLC</text>
            <line x1="14" y1="58" x2="110" y2="58" stroke="#64748b" strokeWidth="1" />
            <path d="M16,56 C38,54 50,24 62,22 C74,24 86,54 108,56" fill="none" stroke="#f472b6" strokeWidth="2.5" />
            <line x1="62" y1="22" x2="62" y2="58" stroke="#fde68a" strokeWidth="1" strokeDasharray="3 2" />
            <text x="62" y="67" fill="#fde68a" fontFamily="sans-serif" fontSize="7.5" fontWeight="700" textAnchor="middle">XL = XC (f₀)</text>
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#2dd4bf" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="58" y="273" fill="#92400e">SINUSOIDAL</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#ccfbf1" />
            <text x="153" y="273" fill="#115e59">RANGKAIAN RLC</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#e0e7ff" />
            <text x="248" y="273" fill="#3730a3">IMPEDANSI Z</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#fce7f3" />
            <text x="343" y="273" fill="#9d174d">RESONANSI</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'fisika_xii_genap_bab7') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fisBab7Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#09090b" />
              <stop offset="50%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#3b0764" />
            </linearGradient>
            <radialGradient id="fisBab7Glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#a855f7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="url(#fisBab7Bg)" />
          {/* Bintang-bintang latar */}
          <g fill="#e2e8f0" opacity="0.75">
            <circle cx="42" cy="36" r="1.4" />
            <circle cx="96" cy="58" r="1.1" />
            <circle cx="154" cy="24" r="1.5" />
            <circle cx="290" cy="34" r="1.2" />
            <circle cx="348" cy="64" r="1.6" />
            <circle cx="322" cy="110" r="1.1" />
            <circle cx="58" cy="116" r="1.2" />
            <circle cx="372" cy="148" r="1.3" />
          </g>
          {/* Kisi ruang-waktu melengkung */}
          <g fill="none" stroke="#818cf8" strokeWidth="1.2" opacity="0.55">
            <path d="M18,158 Q200,208 382,158" />
            <path d="M18,180 Q200,238 382,180" />
            <path d="M36,204 Q200,256 364,204" />
            <path d="M18,136 Q200,176 382,136" />
            <path d="M84,118 Q154,186 116,226" />
            <path d="M142,116 Q180,192 162,232" />
            <path d="M258,116 Q220,192 238,232" />
            <path d="M316,118 Q246,186 284,226" />
          </g>
          {/* Orbit & bola massa bercahaya */}
          <ellipse cx="200" cy="116" rx="108" ry="28" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="6 4" opacity="0.8" />
          <circle cx="200" cy="116" r="56" fill="url(#fisBab7Glow)" />
          <circle cx="200" cy="116" r="24" fill="#f59e0b" stroke="#fef3c7" strokeWidth="2" />
          {/* Jam dilatasi waktu kiri */}
          <g transform="translate(80,74)">
            <circle cx="0" cy="0" r="24" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.4" />
            <line x1="0" y1="0" x2="0" y2="-13" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="0" y1="0" x2="11" y2="5" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />
            <circle cx="0" cy="0" r="2.2" fill="#f8fafc" />
            <text x="0" y="38" fill="#bae6fd" fontFamily="sans-serif" fontSize="8.5" fontWeight="700" textAnchor="middle">Δt = γΔt₀</text>
          </g>
          {/* Lencana E = mc² kanan */}
          <g transform="translate(318,74)">
            <rect x="-46" y="-22" width="92" height="44" rx="10" fill="#0f172a" opacity="0.88" stroke="#fbbf24" strokeWidth="1.8" />
            <text x="0" y="5" fill="#fde68a" fontFamily="sans-serif" fontSize="15" fontWeight="800" textAnchor="middle">E = mc²</text>
            <text x="0" y="36" fill="#e9d5ff" fontFamily="sans-serif" fontSize="8.5" fontWeight="700" textAnchor="middle">c = 3×10⁸ m/s</text>
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#a855f7" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#e0e7ff" />
            <text x="58" y="273" fill="#3730a3">POSTULAT</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="153" y="273" fill="#075985">DILATASI WAKTU</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#f3e8ff" />
            <text x="248" y="273" fill="#6b21a8">KONTRAKSI</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="343" y="273" fill="#92400e">E = mc²</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'fisika_xi_genap_bab7') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-rose-950 to-amber-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fisXiBab7Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="52%" stopColor="#4c0519" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <pattern id="fisXiBab7Grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M 22 0 L 0 0 0 22" fill="none" stroke="#fbbf24" strokeWidth="0.5" opacity="0.14" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#fisXiBab7Bg)" />
          <rect width="400" height="242" fill="url(#fisXiBab7Grid)" />
          {/* Diagram p-V */}
          <g transform="translate(26,24)">
            <rect x="0" y="0" width="218" height="196" rx="10" fill="#0f172a" opacity="0.82" stroke="#f59e0b" strokeWidth="1.2" />
            {/* Sumbu p dan V */}
            <line x1="28" y1="168" x2="202" y2="168" stroke="#cbd5e1" strokeWidth="1.8" />
            <line x1="28" y1="22" x2="28" y2="168" stroke="#cbd5e1" strokeWidth="1.8" />
            <text x="20" y="30" fill="#fde68a" fontFamily="sans-serif" fontSize="11" fontWeight="800" textAnchor="end">P</text>
            <text x="196" y="184" fill="#fde68a" fontFamily="sans-serif" fontSize="11" fontWeight="800" textAnchor="middle">V</text>
            {/* Arsiran usaha di bawah isobarik */}
            <rect x="52" y="54" width="118" height="114" fill="#fbbf24" opacity="0.14" />
            {/* Isobarik (P tetap) */}
            <line x1="52" y1="54" x2="170" y2="54" stroke="#fbbf24" strokeWidth="3.2" strokeLinecap="round" />
            <text x="112" y="46" fill="#fde68a" fontFamily="sans-serif" fontSize="8.5" fontWeight="700" textAnchor="middle">Isobarik (P tetap)</text>
            {/* Isokhorik (V tetap) */}
            <line x1="52" y1="54" x2="52" y2="138" stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
            <text x="58" y="102" fill="#7dd3fc" fontFamily="sans-serif" fontSize="8" fontWeight="700">Isokhorik</text>
            {/* Isotermal (T tetap) */}
            <path d="M52,54 Q96,94 176,108" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
            <text x="148" y="96" fill="#6ee7b7" fontFamily="sans-serif" fontSize="8" fontWeight="700">Isotermal</text>
            {/* Adiabatik (Q = 0) lebih curam */}
            <path d="M52,54 Q88,118 164,148" fill="none" stroke="#fb7185" strokeWidth="3" strokeLinecap="round" />
            <text x="118" y="152" fill="#fda4af" fontFamily="sans-serif" fontSize="8" fontWeight="700">Adiabatik</text>
            {/* Titik awal */}
            <circle cx="52" cy="54" r="4.5" fill="#fef3c7" stroke="#0f172a" strokeWidth="1.4" />
            <text x="112" y="18" fill="#fef3c7" fontFamily="sans-serif" fontSize="9.5" fontWeight="800" textAnchor="middle">DIAGRAM p–V GAS IDEAL</text>
          </g>
          {/* Panel kanan: Siklus Mesin Kalor */}
          <g transform="translate(262,36)">
            <rect x="0" y="0" width="114" height="50" rx="8" fill="#9f1239" stroke="#fda4af" strokeWidth="1.5" />
            <text x="57" y="21" fill="#ffe4e6" fontFamily="sans-serif" fontSize="9" fontWeight="700" textAnchor="middle">TANDON PANAS</text>
            <text x="57" y="38" fill="#fde68a" fontFamily="sans-serif" fontSize="13" fontWeight="800" textAnchor="middle">T₁ · Q₁</text>
            {/* Panah turun */}
            <line x1="57" y1="50" x2="57" y2="70" stroke="#fbbf24" strokeWidth="2.6" />
            <polygon points="57,74 51,64 63,64" fill="#fbbf24" />
            {/* Mesin */}
            <circle cx="57" cy="96" r="22" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.4" />
            <text x="57" y="100" fill="#fef3c7" fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">W</text>
            {/* Panah keluar usaha */}
            <line x1="79" y1="96" x2="108" y2="96" stroke="#34d399" strokeWidth="2.4" />
            <polygon points="113,96 103,90 103,102" fill="#34d399" />
            {/* Panah turun ke dingin */}
            <line x1="57" y1="118" x2="57" y2="136" stroke="#38bdf8" strokeWidth="2.6" />
            <polygon points="57,140 51,130 63,130" fill="#38bdf8" />
            {/* Tandon dingin */}
            <rect x="0" y="140" width="114" height="44" rx="8" fill="#075985" stroke="#7dd3fc" strokeWidth="1.5" />
            <text x="57" y="159" fill="#e0f2fe" fontFamily="sans-serif" fontSize="9" fontWeight="700" textAnchor="middle">TANDON DINGIN</text>
            <text x="57" y="175" fill="#bae6fd" fontFamily="sans-serif" fontSize="12" fontWeight="800" textAnchor="middle">T₂ · Q₂</text>
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#f59e0b" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="58" y="273" fill="#92400e">GAS IDEAL</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#ffe4e6" />
            <text x="153" y="273" fill="#9f1239">PROSES p–V</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="248" y="273" fill="#065f46">Q = ΔU + W</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="343" y="273" fill="#075985">CARNOT</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'fisika_x_ganjil_bab2') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-cyan-950 to-indigo-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fisXBab2Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#164e63" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
            <pattern id="fisXBab2Grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#67e8f9" strokeWidth="0.5" opacity="0.14" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#fisXBab2Bg)" />
          <rect width="400" height="242" fill="url(#fisXBab2Grid)" />
          {/* Lingkaran 7 Besaran Pokok SI */}
          <g transform="translate(200,121)">
            <circle cx="0" cy="0" r="88" fill="none" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="5 4" opacity="0.55" />
            <circle cx="0" cy="0" r="46" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.4" />
            <text x="0" y="-4" fill="#fde68a" fontFamily="sans-serif" fontSize="14" fontWeight="800" textAnchor="middle">7 SI</text>
            <text x="0" y="13" fill="#7dd3fc" fontFamily="sans-serif" fontSize="8.5" fontWeight="700" textAnchor="middle">POKOK &amp; DIMENSI</text>
            {/* 7 node dimensi */}
            {[
              { x: 0, y: -88, d: '[L]', u: 'm', c: '#38bdf8' },
              { x: 69, y: -55, d: '[M]', u: 'kg', c: '#fbbf24' },
              { x: 86, y: 20, d: '[T]', u: 's', c: '#34d399' },
              { x: 38, y: 79, d: '[θ]', u: 'K', c: '#fb7185' },
              { x: -38, y: 79, d: '[I]', u: 'A', c: '#a78bfa' },
              { x: -86, y: 20, d: '[J]', u: 'cd', c: '#facc15' },
              { x: -69, y: -55, d: '[N]', u: 'mol', c: '#2dd4bf' },
            ].map((item, i) => (
              <g key={i}>
                <line x1={item.x * 0.54} y1={item.y * 0.54} x2={item.x * 0.78} y2={item.y * 0.78} stroke={item.c} strokeWidth="1.8" opacity="0.7" />
                <circle cx={item.x} cy={item.y} r="20" fill="#0f172a" stroke={item.c} strokeWidth="2.2" />
                <text x={item.x} y={item.y - 2} fill={item.c} fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">{item.d}</text>
                <text x={item.x} y={item.y + 10} fill="#e2e8f0" fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">{item.u}</text>
              </g>
            ))}
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#38bdf8" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="58" y="273" fill="#075985">BESARAN POKOK</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="153" y="273" fill="#92400e">SATUAN SI</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="248" y="273" fill="#065f46">TURUNAN</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#ede9fe" />
            <text x="343" y="273" fill="#5b21b6">DIMENSI</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'fisika_x_ganjil_bab4') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="fisXBab4Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#064e3b" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <pattern id="fisXBab4Grid" width="22" height="22" patternUnits="userSpaceOnUse">
              <path d="M 22 0 L 0 0 0 22" fill="none" stroke="#34d399" strokeWidth="0.5" opacity="0.16" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="url(#fisXBab4Bg)" />
          <rect width="400" height="242" fill="url(#fisXBab4Grid)" />
          {/* Kurva distribusi normal error */}
          <g transform="translate(22,30)">
            <rect x="0" y="0" width="228" height="184" rx="10" fill="#0f172a" opacity="0.82" stroke="#34d399" strokeWidth="1.2" />
            <text x="114" y="20" fill="#a7f3d0" fontFamily="sans-serif" fontSize="9.5" fontWeight="800" textAnchor="middle">KURVA KETIDAKPASTIAN PENGUKURAN</text>
            {/* Arsiran ±Δx */}
            <path d="M74,154 L74,90 Q94,38 114,38 Q134,38 154,90 L154,154 Z" fill="#34d399" opacity="0.22" />
            {/* Sumbu */}
            <line x1="18" y1="154" x2="210" y2="154" stroke="#94a3b8" strokeWidth="1.6" />
            {/* Kurva lonceng */}
            <path d="M22,153 C52,152 68,120 82,82 C94,50 104,38 114,38 C124,38 134,50 146,82 C160,120 176,152 206,153" fill="none" stroke="#34d399" strokeWidth="3.2" strokeLinecap="round" />
            {/* Garis rata-rata x̄ */}
            <line x1="114" y1="36" x2="114" y2="154" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 3" />
            <text x="114" y="170" fill="#fde68a" fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">x̄ ± Δx</text>
            {/* Batas Δx */}
            <text x="74" y="170" fill="#6ee7b7" fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">−Δx</text>
            <text x="154" y="170" fill="#6ee7b7" fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">+Δx</text>
            {/* Titik sampel */}
            <circle cx="96" cy="148" r="2.6" fill="#38bdf8" />
            <circle cx="110" cy="148" r="2.6" fill="#fbbf24" />
            <circle cx="122" cy="148" r="2.6" fill="#38bdf8" />
            <circle cx="136" cy="148" r="2.6" fill="#38bdf8" />
            <circle cx="105" cy="148" r="2.6" fill="#6ee7b7" />
          </g>
          {/* Target akurasi & presisi kanan */}
          <g transform="translate(322,102)">
            <circle cx="0" cy="0" r="52" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="0" cy="0" r="36" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="20" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="5" fill="#fbbf24" />
            {/* Titik presisi & akurat */}
            <circle cx="-4" cy="-3" r="3.4" fill="#34d399" />
            <circle cx="5" cy="2" r="3.4" fill="#34d399" />
            <circle cx="-2" cy="6" r="3.4" fill="#34d399" />
            <circle cx="4" cy="-6" r="3.4" fill="#34d399" />
            <text x="0" y="70" fill="#e2e8f0" fontFamily="sans-serif" fontSize="8.8" fontWeight="800" textAnchor="middle">AKURAT &amp; PRESISI</text>
            <text x="0" y="83" fill="#fde68a" fontFamily="sans-serif" fontSize="8.5" fontWeight="700" textAnchor="middle">Δx = ½ × NST</text>
          </g>
          {/* Dasar & label */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#34d399" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="58" y="273" fill="#065f46">AKURASI</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="153" y="273" fill="#075985">PRESISI</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="248" y="273" fill="#92400e">Δx = ½ NST</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#ffe4e6" />
            <text x="343" y="273" fill="#9f1239">KR (%)</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'biologi_x_ganjil_bab3') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-900 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bioXBab3Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="55%" stopColor="#134e4a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bioXBab3Bg)" />
          <text x="200" y="22" fill="#a7f3d0" fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">PIRAMIDA URUTAN TAKSON</text>
          {/* Piramida terbalik 7 tingkat */}
          {[
            { y: 30, w: 320, l: 'KINGDOM / REGNUM', c: '#047857' },
            { y: 58, w: 280, l: 'FILUM / DIVISIO', c: '#059669' },
            { y: 86, w: 240, l: 'KELAS (CLASSIS)', c: '#0d9488' },
            { y: 114, w: 200, l: 'ORDO (BANGSA)', c: '#0284c7' },
            { y: 142, w: 160, l: 'FAMILI (SUKU)', c: '#2563eb' },
            { y: 170, w: 120, l: 'GENUS', c: '#7c3aed' },
            { y: 198, w: 86, l: 'SPESIES', c: '#d97706' },
          ].map((t, i) => (
            <g key={i}>
              <rect x={200 - t.w / 2} y={t.y} width={t.w} height="24" rx="5" fill={t.c} stroke="#f8fafc" strokeWidth="1" opacity="0.94" />
              <text x="200" y={t.y + 15.5} fill="#ffffff" fontFamily="sans-serif" fontSize="9.2" fontWeight="800" textAnchor="middle">{t.l}</text>
            </g>
          ))}
          {/* Label contoh binomial di bawah piramida */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#34d399" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="122" height="22" rx="11" fill="#d1fae5" />
            <text x="75" y="273" fill="#065f46" fontStyle="italic">Oryza sativa</text>
            <rect x="142" y="258" width="116" height="22" rx="11" fill="#fef3c7" />
            <text x="200" y="273" fill="#92400e">BINOMIAL</text>
            <rect x="264" y="258" width="122" height="22" rx="11" fill="#e0f2fe" />
            <text x="325" y="273" fill="#075985">5 KINGDOM</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'biologi_x_ganjil_bab5') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-cyan-950 to-emerald-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bioXBab5Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#164e63" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bioXBab5Bg)" />
          <text x="200" y="26" fill="#67e8f9" fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">STRUKTUR SEL PROKARIOTIK (BAKTERI)</text>
          {/* Flagela */}
          <path d="M298,128 C326,102 342,154 374,122" fill="none" stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M296,144 C324,162 340,122 368,156" fill="none" stroke="#2dd4bf" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
          {/* Kapsul & Dinding Sel */}
          <rect x="74" y="64" width="232" height="128" rx="64" fill="#065f46" stroke="#34d399" strokeWidth="4" />
          <rect x="86" y="76" width="208" height="104" rx="52" fill="#0f766e" stroke="#fbbf24" strokeWidth="2.5" />
          <rect x="96" y="86" width="188" height="84" rx="42" fill="#0c4a6e" stroke="#7dd3fc" strokeWidth="1.5" />
          {/* Pili */}
          <g stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round">
            <line x1="120" y1="64" x2="112" y2="50" />
            <line x1="168" y1="64" x2="168" y2="48" />
            <line x1="216" y1="64" x2="220" y2="49" />
            <line x1="262" y1="64" x2="270" y2="52" />
            <line x1="120" y1="192" x2="112" y2="206" />
            <line x1="172" y1="192" x2="170" y2="208" />
            <line x1="224" y1="192" x2="230" y2="207" />
          </g>
          {/* Nukleoid DNA utama */}
          <path d="M126,126 C140,98 166,154 182,116 C196,86 220,152 238,120" fill="none" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
          <text x="180" y="160" fill="#fef08a" fontFamily="sans-serif" fontSize="8.5" fontWeight="700" textAnchor="middle">Nukleoid (DNA)</text>
          {/* Plasmid */}
          <circle cx="256" cy="126" r="14" fill="none" stroke="#f472b6" strokeWidth="2.8" />
          <text x="256" y="152" fill="#fbcfe8" fontFamily="sans-serif" fontSize="7.8" fontWeight="700" textAnchor="middle">Plasmid</text>
          {/* Ribosom */}
          <g fill="#e0f2fe">
            <circle cx="116" cy="116" r="3.2" />
            <circle cx="132" cy="148" r="2.8" />
            <circle cx="204" cy="102" r="3" />
            <circle cx="222" cy="146" r="2.8" />
            <circle cx="152" cy="104" r="2.8" />
          </g>
          {/* Label bawah */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#2dd4bf" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="58" y="273" fill="#065f46">PROKARIOTIK</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="153" y="273" fill="#92400e">EUBACTERIA</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#fce7f3" />
            <text x="248" y="273" fill="#9d174d">ARCHAEA</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="343" y="273" fill="#075985">FERMENTASI</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'biologi_x_genap_bab9') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-900 to-sky-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bioXBab9Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="48%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bioXBab9Bg)" />
          <text x="200" y="26" fill="#a7f3d0" fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">BUMI HIJAU &amp; MITIGASI PERUBAHAN IKLIM</text>
          {/* Bola bumi tengah */}
          <g transform="translate(200,126)">
            <circle cx="0" cy="0" r="78" fill="#38bdf8" opacity="0.14" stroke="#6ee7b7" strokeWidth="1.4" strokeDasharray="5 4" />
            <circle cx="0" cy="0" r="56" fill="#0284c7" stroke="#bae6fd" strokeWidth="2.4" />
            {/* Benua hijau */}
            <path d="M-28,-32 Q-6,-42 12,-24 Q24,-10 8,4 Q-4,16 -24,2 Q-38,-14 -28,-32 Z" fill="#10b981" />
            <path d="M16,10 Q38,14 34,36 Q18,46 8,28 Z" fill="#34d399" />
            <path d="M-38,18 Q-20,24 -18,44 Q-36,42 -42,26 Z" fill="#059669" />
          </g>
          {/* Ikon kiri: pengurangan emisi CO2 */}
          <g transform="translate(64,126)">
            <rect x="-42" y="-36" width="84" height="72" rx="12" fill="#0f172a" opacity="0.86" stroke="#fbbf24" strokeWidth="1.8" />
            <text x="0" y="-10" fill="#fde68a" fontFamily="sans-serif" fontSize="15" fontWeight="800" textAnchor="middle">CO₂ ↓</text>
            <text x="0" y="10" fill="#cbd5e1" fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">TEKAN EMISI</text>
            <text x="0" y="23" fill="#6ee7b7" fontFamily="sans-serif" fontSize="7.8" fontWeight="600" textAnchor="middle">Energi Bersih</text>
          </g>
          {/* Ikon kanan: 3R & bioremediasi */}
          <g transform="translate(336,126)">
            <rect x="-42" y="-36" width="84" height="72" rx="12" fill="#0f172a" opacity="0.86" stroke="#34d399" strokeWidth="1.8" />
            <text x="0" y="-10" fill="#6ee7b7" fontFamily="sans-serif" fontSize="15" fontWeight="800" textAnchor="middle">3R ♻</text>
            <text x="0" y="10" fill="#cbd5e1" fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">BIOREMEDIASI</text>
            <text x="0" y="23" fill="#7dd3fc" fontFamily="sans-serif" fontSize="7.8" fontWeight="600" textAnchor="middle">Bioplastik</text>
          </g>
          {/* Label bawah */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#34d399" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8.2" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#ffe4e6" />
            <text x="58" y="273" fill="#9f1239">POLUSI</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="153" y="273" fill="#92400e">GRK &amp; IKLIM</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="248" y="273" fill="#065f46">3R &amp; KOMPOS</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="343" y="273" fill="#075985">BIOTEK HIJAU</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'biologi_xi_ganjil_bab2') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-teal-950 to-sky-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bioXiBab2Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#115e59" />
              <stop offset="100%" stopColor="#0c4a6e" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bioXiBab2Bg)" />
          <text x="200" y="24" fill="#99f6e4" fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">MEMBRAN PLASMA &amp; TRANSPOR ZAT</text>
          <text x="200" y="42" fill="#cbd5e1" fontFamily="sans-serif" fontSize="7.6" fontWeight="700" textAnchor="middle">EKSTRASELULER (LUAR SEL)</text>
          {/* Fosfolipid bilayer */}
          <g>
            {[24, 48, 72, 96, 120, 144, 212, 236, 260, 284, 308, 332, 356, 380].map((cx) => (
              <g key={`top-${cx}`}>
                <line x1={cx - 3} y1="108" x2={cx - 4} y2="138" stroke="#fde68a" strokeWidth="2.2" opacity="0.85" />
                <line x1={cx + 3} y1="108" x2={cx + 4} y2="138" stroke="#fde68a" strokeWidth="2.2" opacity="0.85" />
                <circle cx={cx} cy="102" r="8" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
              </g>
            ))}
            {[24, 48, 72, 96, 120, 144, 212, 236, 260, 284, 308, 332, 356, 380].map((cx) => (
              <g key={`bot-${cx}`}>
                <line x1={cx - 3} y1="176" x2={cx - 4} y2="146" stroke="#fde68a" strokeWidth="2.2" opacity="0.85" />
                <line x1={cx + 3} y1="176" x2={cx + 4} y2="146" stroke="#fde68a" strokeWidth="2.2" opacity="0.85" />
                <circle cx={cx} cy="182" r="8" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.2" />
              </g>
            ))}
          </g>
          {/* Protein kanal (tengah) */}
          <g transform="translate(178,142)">
            <rect x="-24" y="-56" width="16" height="112" rx="8" fill="#a855f7" stroke="#e9d5ff" strokeWidth="1.5" />
            <rect x="8" y="-56" width="16" height="112" rx="8" fill="#a855f7" stroke="#e9d5ff" strokeWidth="1.5" />
            <line x1="0" y1="-74" x2="0" y2="70" stroke="#34d399" strokeWidth="3" strokeDasharray="4 3" />
            <polygon points="-6,64 6,64 0,76" fill="#34d399" />
            <circle cx="0" cy="-68" r="5.5" fill="#6ee7b7" />
            <circle cx="0" cy="-12" r="5" fill="#6ee7b7" />
            <circle cx="0" cy="34" r="5" fill="#6ee7b7" />
          </g>
          {/* Difusi sederhana kiri */}
          <g transform="translate(84,142)">
            <line x1="0" y1="-70" x2="0" y2="66" stroke="#fbbf24" strokeWidth="2.6" strokeDasharray="3 3" />
            <polygon points="-5,60 5,60 0,72" fill="#fbbf24" />
            <circle cx="-10" cy="-68" r="4.5" fill="#fde047" />
            <circle cx="10" cy="-62" r="4" fill="#fde047" />
            <text x="0" y="-79" fill="#fef08a" fontFamily="sans-serif" fontSize="7.5" fontWeight="800" textAnchor="middle">O₂ / CO₂</text>
          </g>
          {/* Pompa ion ATP kanan */}
          <g transform="translate(320,142)">
            <rect x="-20" y="-52" width="40" height="104" rx="14" fill="#f97316" opacity="0.92" stroke="#fed7aa" strokeWidth="1.6" />
            <text x="0" y="-12" fill="#fff7ed" fontFamily="sans-serif" fontSize="8.5" fontWeight="800" textAnchor="middle">Na⁺/K⁺</text>
            <text x="0" y="6" fill="#fef08a" fontFamily="sans-serif" fontSize="10" fontWeight="900" textAnchor="middle">ATP</text>
            <text x="0" y="22" fill="#ffedd5" fontFamily="sans-serif" fontSize="6.8" fontWeight="700" textAnchor="middle">AKTIF</text>
            <line x1="-10" y1="68" x2="-10" y2="-66" stroke="#fb7185" strokeWidth="2.5" />
            <polygon points="-15,-60 -5,-60 -10,-72" fill="#fb7185" />
          </g>
          <text x="200" y="222" fill="#cbd5e1" fontFamily="sans-serif" fontSize="7.6" fontWeight="700" textAnchor="middle">INTRASELULER (DALAM SEL)</text>
          {/* Label bawah */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#2dd4bf" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="58" y="273" fill="#92400e">DIFUSI</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="153" y="273" fill="#065f46">OSMOSIS</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#f3e8ff" />
            <text x="248" y="273" fill="#6b21a8">KANAL ION</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#ffedd5" />
            <text x="343" y="273" fill="#9a3412">POMPA ATP</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'biologi_xi_genap_bab5') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-emerald-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bioXiBab5Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="52%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bioXiBab5Bg)" />
          <text x="200" y="25" fill="#6ee7b7" fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">3 LAPIS SISTEM PERTAHANAN TUBUH</text>
          {/* Perisai imun tengah */}
          <g transform="translate(200,130)">
            <path d="M0,-76 L62,-50 L54,24 Q30,68 0,84 Q-30,68 -54,24 L-62,-50 Z" fill="#0d9488" opacity="0.28" stroke="#5eead4" strokeWidth="2.8" />
            <path d="M0,-58 L46,-38 L40,18 Q22,52 0,64 Q-22,52 -40,18 L-46,-38 Z" fill="#0f766e" opacity="0.55" stroke="#99f6e4" strokeWidth="1.6" />
            {/* Simbol antibodi Y di tengah perisai */}
            <path d="M0,32 L0,-6 M0,-6 L-22,-28 M0,-6 L22,-28" fill="none" stroke="#fde047" strokeWidth="6" strokeLinecap="round" />
            <circle cx="-25" cy="-31" r="6" fill="#fb7185" />
            <circle cx="25" cy="-31" r="6" fill="#fb7185" />
          </g>
          {/* Kiri: Nonspesifik */}
          <g transform="translate(64,126)">
            <rect x="-46" y="-44" width="92" height="88" rx="12" fill="#0f172a" opacity="0.88" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="0" y="-20" fill="#7dd3fc" fontFamily="sans-serif" fontSize="8.5" fontWeight="800" textAnchor="middle">GARIS 1 &amp; 2</text>
            <text x="0" y="-3" fill="#e2e8f0" fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">Kulit &amp; Mukus</text>
            <text x="0" y="12" fill="#e2e8f0" fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">Fagositosis</text>
            <text x="0" y="27" fill="#6ee7b7" fontFamily="sans-serif" fontSize="7.6" fontWeight="600" textAnchor="middle">Inflamasi &amp; Demam</text>
          </g>
          {/* Kanan: Spesifik */}
          <g transform="translate(336,126)">
            <rect x="-46" y="-44" width="92" height="88" rx="12" fill="#0f172a" opacity="0.88" stroke="#fbbf24" strokeWidth="1.8" />
            <text x="0" y="-20" fill="#fde68a" fontFamily="sans-serif" fontSize="8.5" fontWeight="800" textAnchor="middle">GARIS 3</text>
            <text x="0" y="-3" fill="#e2e8f0" fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">Limfosit B &amp; T</text>
            <text x="0" y="12" fill="#e2e8f0" fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">Antibodi Spesifik</text>
            <text x="0" y="27" fill="#a7f3d0" fontFamily="sans-serif" fontSize="7.6" fontWeight="600" textAnchor="middle">Vaksin &amp; Memori</text>
          </g>
          {/* Label bawah */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#34d399" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="58" y="273" fill="#075985">NONSPESIFIK</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="153" y="273" fill="#92400e">ANTIBODI</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="248" y="273" fill="#065f46">VAKSINASI</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#ffe4e6" />
            <text x="343" y="273" fill="#9f1239">AUTOIMUN</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'biologi_xi_genap_bab7') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-rose-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bioXiBab7Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="50%" stopColor="#3b0764" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bioXiBab7Bg)" />
          <text x="200" y="24" fill="#f5d0fe" fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">POROS ENDOKRIN &amp; SIKLUS HORMON</text>
          {/* Kiri: Poros Hipotalamus -> Hipofisis -> Gonad */}
          <g transform="translate(86,128)">
            <rect x="-64" y="-76" width="128" height="34" rx="10" fill="#7c3aed" stroke="#ddd6fe" strokeWidth="1.5" />
            <text x="0" y="-61" fill="#ffffff" fontFamily="sans-serif" fontSize="8.5" fontWeight="800" textAnchor="middle">HIPOTALAMUS</text>
            <text x="0" y="-49" fill="#ede9fe" fontFamily="sans-serif" fontSize="7.4" fontWeight="600" textAnchor="middle">Hormon GnRH</text>
            <line x1="0" y1="-42" x2="0" y2="-20" stroke="#fde047" strokeWidth="2.4" />
            <polygon points="-5,-24 5,-24 0,-16" fill="#fde047" />
            <rect x="-64" y="-16" width="128" height="34" rx="10" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
            <text x="0" y="-1" fill="#ffffff" fontFamily="sans-serif" fontSize="8.5" fontWeight="800" textAnchor="middle">HIPOFISIS</text>
            <text x="0" y="11" fill="#e0f2fe" fontFamily="sans-serif" fontSize="7.4" fontWeight="600" textAnchor="middle">FSH &amp; LH</text>
            <line x1="0" y1="18" x2="0" y2="40" stroke="#fde047" strokeWidth="2.4" />
            <polygon points="-5,36 5,36 0,44" fill="#fde047" />
            <rect x="-64" y="44" width="128" height="34" rx="10" fill="#e11d48" stroke="#fecdd3" strokeWidth="1.5" />
            <text x="0" y="59" fill="#ffffff" fontFamily="sans-serif" fontSize="8.5" fontWeight="800" textAnchor="middle">GONAD</text>
            <text x="0" y="71" fill="#ffe4e6" fontFamily="sans-serif" fontSize="7" fontWeight="600" textAnchor="middle">Estrogen · Prog · Testo</text>
          </g>
          {/* Kanan: Grafik Siklus 28 Hari */}
          <g transform="translate(280,132)">
            <rect x="-98" y="-76" width="196" height="148" rx="12" fill="#0f172a" opacity="0.88" stroke="#f0abfc" strokeWidth="1.5" />
            <text x="0" y="-58" fill="#f5d0fe" fontFamily="sans-serif" fontSize="8" fontWeight="800" textAnchor="middle">KURVA SIKLUS 28 HARI</text>
            <line x1="-80" y1="44" x2="82" y2="44" stroke="#64748b" strokeWidth="1.4" />
            <line x1="-80" y1="-44" x2="-80" y2="44" stroke="#64748b" strokeWidth="1.4" />
            {/* Garis ovulasi hari 14 */}
            <line x1="0" y1="-44" x2="0" y2="44" stroke="#fde047" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="0" y="-46" fill="#fde047" fontFamily="sans-serif" fontSize="6.4" fontWeight="800" textAnchor="middle">OVULASI</text>
            {/* Kurva LH */}
            <path d="M-78,34 L-20,32 L-8,12 L0,-34 L10,20 L28,33 L78,35" fill="none" stroke="#facc15" strokeWidth="2.2" />
            {/* Kurva Estrogen */}
            <path d="M-78,30 Q-30,26 -10,-12 Q4,20 34,2 Q60,12 78,30" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
            {/* Kurva Progesteron */}
            <path d="M-78,40 L-2,38 Q30,-22 52,-12 Q68,6 78,38" fill="none" stroke="#fb7185" strokeWidth="2.2" />
            <text x="-76" y="58" fill="#cbd5e1" fontFamily="sans-serif" fontSize="7" fontWeight="700">H-1</text>
            <text x="-6" y="58" fill="#fde047" fontFamily="sans-serif" fontSize="7" fontWeight="700">H-14</text>
            <text x="64" y="58" fill="#cbd5e1" fontFamily="sans-serif" fontSize="7" fontWeight="700">H-28</text>
          </g>
          {/* Label bawah */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#e879f9" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#f3e8ff" />
            <text x="58" y="273" fill="#6b21a8">GnRH</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="153" y="273" fill="#075985">FSH &amp; LH</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#ffe4e6" />
            <text x="248" y="273" fill="#9f1239">SIKLUS HAID</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="343" y="273" fill="#92400e">HOMEOSTASIS</text>
          </g>
        </svg>
      </div>
    );
  }

  if (coverKey === 'biologi_xi_genap_bab8') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-950 to-amber-950 ${className}`}
      >
        <svg viewBox="0 0 400 300" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bioXiBab8Bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="55%" stopColor="#134e4a" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#bioXiBab8Bg)" />
          <text x="200" y="24" fill="#fde68a" fontFamily="sans-serif" fontSize="10" fontWeight="800" textAnchor="middle">SIKLUS TUMBUH KEMBANG MAKHLUK HIDUP</text>
          {/* 3 Panel: Tumbuhan, Hewan, Manusia */}
          {/* Panel 1: Tumbuhan */}
          <g transform="translate(70,130)">
            <rect x="-54" y="-76" width="108" height="148" rx="14" fill="#0f172a" opacity="0.82" stroke="#34d399" strokeWidth="1.8" />
            <text x="0" y="-56" fill="#6ee7b7" fontFamily="sans-serif" fontSize="8.6" fontWeight="800" textAnchor="middle">TUMBUHAN</text>
            {/* Tanah */}
            <rect x="-40" y="18" width="80" height="8" rx="4" fill="#92400e" />
            {/* Tahap biji -> kecambah -> tunas */}
            <ellipse cx="-26" cy="14" rx="7" ry="5" fill="#d97706" />
            <path d="M-2,18 L-2,-6 Q-12,-14 -14,-6 Q-8,-2 -2,-4 Q6,-16 10,-6 Q4,0 -2,-2" fill="#4ade80" stroke="#16a34a" strokeWidth="1.2" />
            <path d="M24,18 L24,-34" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="16" cy="-22" rx="10" ry="6" transform="rotate(-25 16 -22)" fill="#4ade80" />
            <ellipse cx="32" cy="-26" rx="10" ry="6" transform="rotate(25 32 -26)" fill="#86efac" />
            <text x="0" y="44" fill="#cbd5e1" fontFamily="sans-serif" fontSize="7.4" fontWeight="700" textAnchor="middle">Epigeal &amp; Hipogeal</text>
            <text x="0" y="57" fill="#6ee7b7" fontFamily="sans-serif" fontSize="7" fontWeight="600" textAnchor="middle">Auksin · Giberelin</text>
          </g>
          {/* Panel 2: Hewan */}
          <g transform="translate(200,130)">
            <rect x="-54" y="-76" width="108" height="148" rx="14" fill="#0f172a" opacity="0.82" stroke="#38bdf8" strokeWidth="1.8" />
            <text x="0" y="-56" fill="#7dd3fc" fontFamily="sans-serif" fontSize="8.6" fontWeight="800" textAnchor="middle">HEWAN</text>
            {/* Lingkaran siklus metamorfosis */}
            <circle cx="0" cy="-6" r="30" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx="0" cy="-36" r="8" fill="#fde047" />
            <circle cx="30" cy="-6" r="8" fill="#4ade80" />
            <circle cx="0" cy="24" r="8" fill="#a78bfa" />
            <circle cx="-30" cy="-6" r="9" fill="#fb923c" />
            <text x="0" y="46" fill="#cbd5e1" fontFamily="sans-serif" fontSize="7.4" fontWeight="700" textAnchor="middle">Telur → Larva → Pupa</text>
            <text x="0" y="58" fill="#7dd3fc" fontFamily="sans-serif" fontSize="7" fontWeight="600" textAnchor="middle">→ Imago (Dewasa)</text>
          </g>
          {/* Panel 3: Manusia */}
          <g transform="translate(330,130)">
            <rect x="-54" y="-76" width="108" height="148" rx="14" fill="#0f172a" opacity="0.82" stroke="#fbbf24" strokeWidth="1.8" />
            <text x="0" y="-56" fill="#fde68a" fontFamily="sans-serif" fontSize="8.6" fontWeight="800" textAnchor="middle">MANUSIA</text>
            {/* Siluet bertahap naik tinggi */}
            <g fill="#fbbf24">
              <circle cx="-26" cy="4" r="6" />
              <rect x="-32" y="11" width="12" height="14" rx="5" />
              <circle cx="-2" cy="-12" r="7.5" fill="#fcd34d" />
              <rect x="-9" y="-3" width="14" height="28" rx="6" fill="#fcd34d" />
              <circle cx="24" cy="-28" r="9" fill="#fef08a" />
              <rect x="15" y="-17" width="18" height="42" rx="7" fill="#fef08a" />
            </g>
            <text x="0" y="46" fill="#cbd5e1" fontFamily="sans-serif" fontSize="7.4" fontWeight="700" textAnchor="middle">Bayi → Remaja</text>
            <text x="0" y="58" fill="#fde68a" fontFamily="sans-serif" fontSize="7" fontWeight="600" textAnchor="middle">→ Dewasa → Lansia</text>
          </g>
          {/* Label bawah */}
          <rect x="0" y="242" width="400" height="58" fill="#0f172a" />
          <line x1="0" y1="242" x2="400" y2="242" stroke="#fbbf24" strokeWidth="2.5" />
          <g fontFamily="sans-serif" fontSize="8" fontWeight="700" textAnchor="middle">
            <rect x="14" y="258" width="88" height="22" rx="11" fill="#d1fae5" />
            <text x="58" y="273" fill="#065f46">FITOHORMON</text>
            <rect x="109" y="258" width="88" height="22" rx="11" fill="#e0f2fe" />
            <text x="153" y="273" fill="#075985">METAMORFOSIS</text>
            <rect x="204" y="258" width="88" height="22" rx="11" fill="#fef3c7" />
            <text x="248" y="273" fill="#92400e">PUBERTAS</text>
            <rect x="299" y="258" width="88" height="22" rx="11" fill="#f3e8ff" />
            <text x="343" y="273" fill="#6b21a8">GEN &amp; NUTRISI</text>
          </g>
        </svg>
      </div>
    );
  }

  if ((!src || errored) && illustration) {
    return (
      <CuratedBookCoverSvg
        illustration={illustration}
        alt={alt}
        className={className}
      />
    );
  }

  if (!src || errored) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${theme.gradientFallback} p-4 text-center text-white`}
      >
        <BookOpen className="h-8 w-8 opacity-90" />
        <span className="mt-2 text-xs font-bold uppercase tracking-wider opacity-95">
          {field || 'Buku Bacaan'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

function WirausahaVisual({
  highlights,
  theme,
}: {
  highlights?: string[];
  theme: FieldTheme;
}) {
  const pillars = [
    { label: 'Percaya Diri', angle: -90 },
    { label: 'Fokus Hasil', angle: -18 },
    { label: 'Berani Risiko', angle: 54 },
    { label: 'Kepemimpinan', angle: 126 },
    { label: 'Kreatif & Inovatif', angle: 198 },
  ];

  return (
    <div className={`rounded-xl border ${theme.softBorder} ${theme.softBg} p-4`}>
      <div className="mb-3 flex items-center gap-2">
        <Compass className={`h-4 w-4 ${theme.accentText}`} />
        <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
          Kompas 5 Karakter Wirausahawan Muda
        </p>
      </div>
      <div className="grid items-center gap-4 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <svg
            viewBox="0 0 260 220"
            className="h-44 w-full max-w-[260px]"
            role="img"
            aria-label="Diagram 5 karakteristik wirausahawan"
          >
            <circle cx="130" cy="110" r="82" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
            <circle cx="130" cy="110" r="40" fill={theme.hexPrimary} opacity="0.12" />
            <circle cx="130" cy="110" r="30" fill={theme.hexPrimary} />
            <text x="130" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
              JIWA
            </text>
            <text x="130" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600">
              WIRAUSAHA
            </text>
            {pillars.map((p, idx) => {
              const rad = (p.angle * Math.PI) / 180;
              const x = 130 + Math.cos(rad) * 82;
              const y = 110 + Math.sin(rad) * 82;
              const lx = 130 + Math.cos(rad) * 102;
              const ly = 110 + Math.sin(rad) * 102;
              return (
                <g key={p.label}>
                  <line x1="130" y1="110" x2={x} y2={y} stroke={theme.hexSecondary} strokeWidth="1.5" opacity="0.55" />
                  <circle cx={x} cy={y} r="12" fill={idx % 2 === 0 ? theme.hexPrimary : theme.hexSecondary} />
                  <text x={x} y={y + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                    {idx + 1}
                  </text>
                  <text
                    x={lx}
                    y={ly + (p.angle === -90 ? -4 : 4)}
                    textAnchor={Math.cos(rad) > 0.25 ? 'start' : Math.cos(rad) < -0.25 ? 'end' : 'middle'}
                    fill="#1E293B"
                    fontSize="8.5"
                    fontWeight="700"
                  >
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div className="space-y-2 md:col-span-7">
          {(highlights && highlights.length > 0
            ? highlights
            : pillars.map((p) => p.label)
          ).map((item, idx) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-white/80 bg-white px-3 py-2 shadow-xs"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-white ${
                  idx % 2 === 0 ? theme.accentBg : 'bg-slate-700'
                }`}
              >
                {idx + 1}
              </span>
              <span className="text-xs font-medium text-slate-800">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SixMVisual({
  sixMData,
  theme,
}: {
  sixMData?: BahanAjarSixMItem[];
  theme: FieldTheme;
}) {
  if (!sixMData || sixMData.length === 0) return null;
  const accents = [
    'bg-sky-600',
    'bg-emerald-600',
    'bg-amber-600',
    'bg-slate-700',
    'bg-indigo-600',
    'bg-rose-600',
  ];

  return (
    <div className={`rounded-xl border ${theme.softBorder} bg-white p-4 space-y-3`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cog className={`h-4 w-4 ${theme.accentText}`} />
          <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
            Peta Analisis Sumber Daya 6M
          </p>
        </div>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
          Fondasi Perencanaan Usaha
        </span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {sixMData.map((item, idx) => (
          <div
            key={item.key}
            className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-1.5"
          >
            <div className="flex items-center gap-2">
              <span
                className={`rounded px-2 py-0.5 text-[10px] font-bold text-white ${accents[idx % accents.length]}`}
              >
                {item.key}
              </span>
              <span className="text-xs font-bold text-slate-900">{item.label}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductionK3Visual({
  steps,
  theme,
}: {
  steps?: BahanAjarProductionStep[];
  theme: FieldTheme;
}) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-700" />
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-900">
            Alur Tahapan Produksi &amp; Panduan K3
          </p>
        </div>
        <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800 border border-emerald-200">
          Utamakan Keselamatan Kerja
        </span>
      </div>

      <div className="space-y-2.5">
        {steps.map((s, idx) => (
          <div
            key={s.step}
            className="grid gap-2 rounded-lg border border-slate-200 bg-slate-50/50 p-3 sm:grid-cols-12 sm:items-start"
          >
            <div className="flex items-start gap-2.5 sm:col-span-7">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${theme.accentBg}`}
              >
                {s.step}
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {s.title}
                  {idx < steps.length - 1 && (
                    <span className="ml-1.5 text-[10px] font-normal text-slate-400">→</span>
                  )}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{s.detail}</p>
              </div>
            </div>
            <div className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-2 sm:col-span-5">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-amber-900">
                <ShieldCheck className="h-3 w-3" />
                <span>Catatan K3</span>
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-amber-950">{s.k3Note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PackagingLevelsVisual({
  packagingLevels,
  theme,
}: {
  packagingLevels?: BahanAjarPackagingLevels;
  theme: FieldTheme;
}) {
  if (!packagingLevels) return null;

  const tiers = [
    {
      level: 'Lapis 1',
      name: 'Kemasan Primer',
      desc: packagingLevels.primer,
      badge: 'bg-teal-700 text-white',
      box: 'border-teal-200 bg-teal-50/50',
    },
    {
      level: 'Lapis 2',
      name: 'Kemasan Sekunder',
      desc: packagingLevels.sekunder,
      badge: 'bg-sky-700 text-white',
      box: 'border-sky-200 bg-sky-50/50',
    },
    {
      level: 'Lapis 3',
      name: 'Kemasan Tersier',
      desc: packagingLevels.tersier,
      badge: 'bg-slate-800 text-white',
      box: 'border-slate-200 bg-slate-50/70',
    },
  ];

  return (
    <div className={`rounded-xl border ${theme.softBorder} bg-white p-4 space-y-3`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Package className={`h-4 w-4 ${theme.accentText}`} />
          <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
            Sistem Pengemasan 3 Lapis &amp; Label Identitas
          </p>
        </div>
        <span className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
          Standar Siap Distribusi
        </span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {tiers.map((tier) => (
          <div key={tier.name} className={`rounded-lg border p-3 space-y-1.5 ${tier.box}`}>
            <div className="flex items-center gap-1.5">
              <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${tier.badge}`}>
                {tier.level}
              </span>
              <span className="text-xs font-bold text-slate-900">{tier.name}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700">{tier.desc}</p>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
        <span className="font-bold text-amber-900">Isi Wajib Label Identitas: </span>
        {packagingLevels.labelInfo}
      </div>
    </div>
  );
}

function CircularFlowVisual() {
  const actors = [
    {
      code: 'RTK',
      title: 'Rumah Tangga Konsumen',
      role: 'Pemilik faktor produksi (tanah, kerja, modal, keahlian) & pembeli barang/jasa.',
      flow: 'Menerima sewa, upah, bunga, laba → belanja kebutuhan.',
      card: 'border-teal-200 bg-teal-50/70',
      badge: 'bg-teal-700 text-white',
    },
    {
      code: 'RTP',
      title: 'Rumah Tangga Produsen',
      role: 'Mengolah faktor produksi menjadi barang & jasa siap pakai.',
      flow: 'Membayar balas jasa ke RTK → menerima pendapatan penjualan.',
      card: 'border-amber-200 bg-amber-50/70',
      badge: 'bg-amber-700 text-white',
    },
    {
      code: 'RTN',
      title: 'Pemerintah (Negara)',
      role: 'Regulator, penyedia fasilitas publik, serta pelaku melalui BUMN.',
      flow: 'Memungut pajak RTK/RTP → menyalurkan subsidi & infrastruktur.',
      card: 'border-sky-200 bg-sky-50/70',
      badge: 'bg-sky-700 text-white',
    },
    {
      code: 'MLN',
      title: 'Masyarakat Luar Negeri',
      role: 'Mitra perdagangan internasional & arus investasi lintas negara.',
      flow: 'Ekspor (menghasilkan devisa) ↔ Impor (pemenuh kebutuhan).',
      card: 'border-indigo-200 bg-indigo-50/70',
      badge: 'bg-indigo-700 text-white',
    },
  ];

  return (
    <div className="rounded-xl border border-sky-200 bg-white p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wide text-sky-900">
          Diagram Interaksi 4 Pelaku Ekonomi (Circular Flow)
        </p>
        <span className="rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-800">
          Perekonomian Terbuka 4 Sektor
        </span>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {actors.map((a) => (
          <div key={a.code} className={`rounded-lg border p-3 space-y-1.5 ${a.card}`}>
            <div className="flex items-center gap-2">
              <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${a.badge}`}>{a.code}</span>
              <span className="text-xs font-bold text-slate-900">{a.title}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-800">{a.role}</p>
            <p className="text-[11px] font-semibold text-slate-600">↻ {a.flow}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function EquilibriumInteractiveVisual() {
  const [price, setPrice] = useState(20);
  const qd = 100 - 2 * price;
  const qs = 20 + 2 * price;
  const diff = qs - qd;

  // Map Q (0..100) to x (40..280) and P (0..45) to y (180..20)
  const xScale = (q: number) => 40 + (q / 100) * 240;
  const yScale = (p: number) => 180 - (p / 45) * 160;

  const statusLabel =
    diff === 0
      ? 'Keseimbangan Pasar (Equilibrium)'
      : diff > 0
        ? `Surplus / Kelebihan Penawaran (+${diff} unit)`
        : `Shortage / Kekurangan Barang (${Math.abs(diff)} unit)`;
  const statusTone =
    diff === 0
      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
      : diff > 0
        ? 'border-amber-300 bg-amber-50 text-amber-900'
        : 'border-rose-300 bg-rose-50 text-rose-900';

  return (
    <div className="rounded-xl border border-amber-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-amber-900">
            Simulasi Interaktif Kurva Permintaan, Penawaran &amp; Equilibrium
          </p>
          <p className="text-[11px] text-slate-600">
            Fungsi contoh: <span className="font-mono font-semibold">Qd = 100 − 2P</span> ·{' '}
            <span className="font-mono font-semibold">Qs = 20 + 2P</span> (P dalam ribu rupiah)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPrice(20)}
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          Ke Titik Ekuilibrium (Rp20.000)
        </button>
      </div>

      <div className="grid items-center gap-4 md:grid-cols-12">
        <div className="md:col-span-6 flex justify-center">
          <svg
            viewBox="0 0 310 210"
            className="h-52 w-full max-w-[310px] rounded-lg border border-slate-200 bg-slate-50/70"
            role="img"
            aria-label="Kurva permintaan, penawaran, dan titik keseimbangan pasar"
          >
            {/* Grid */}
            {[10, 20, 30, 40].map((pTick) => (
              <line key={pTick} x1="40" y1={yScale(pTick)} x2="280" y2={yScale(pTick)} stroke="#E2E8F0" strokeDasharray="3 3" />
            ))}
            {/* Axes */}
            <line x1="40" y1="180" x2="288" y2="180" stroke="#334155" strokeWidth="1.5" />
            <line x1="40" y1="180" x2="40" y2="16" stroke="#334155" strokeWidth="1.5" />
            <text x="16" y="14" fontSize="9" fill="#334155" fontWeight="700">P (rb)</text>
            <text x="275" y="196" fontSize="9" fill="#334155" fontWeight="700">Q</text>

            {/* Demand line: P=40 -> Q=20; P=5 -> Q=90 */}
            <line
              x1={xScale(20)}
              y1={yScale(40)}
              x2={xScale(90)}
              y2={yScale(5)}
              stroke="#DC2626"
              strokeWidth="2.5"
            />
            <text x={xScale(90) + 2} y={yScale(5) + 2} fontSize="10" fill="#B91C1C" fontWeight="700">D</text>

            {/* Supply line: P=5 -> Q=30; P=40 -> Q=100 */}
            <line
              x1={xScale(30)}
              y1={yScale(5)}
              x2={xScale(100)}
              y2={yScale(40)}
              stroke="#047857"
              strokeWidth="2.5"
            />
            <text x={xScale(100) - 8} y={yScale(40) - 5} fontSize="10" fill="#047857" fontWeight="700">S</text>

            {/* Equilibrium point (P=20, Q=60) */}
            <circle cx={xScale(60)} cy={yScale(20)} r="4" fill="#0F172A" />
            <text x={xScale(60) + 6} y={yScale(20) + 3} fontSize="8.5" fill="#0F172A" fontWeight="700">
              E(60, 20)
            </text>

            {/* Current Price horizontal line */}
            <line
              x1="40"
              y1={yScale(price)}
              x2="280"
              y2={yScale(price)}
              stroke="#D97706"
              strokeWidth="1.5"
              strokeDasharray="5 3"
            />
            <circle cx={xScale(qd)} cy={yScale(price)} r="4.5" fill="#DC2626" />
            <circle cx={xScale(qs)} cy={yScale(price)} r="4.5" fill="#047857" />
            <text x="10" y={yScale(price) + 3} fontSize="8.5" fill="#B45309" fontWeight="700">
              {price}rb
            </text>
          </svg>
        </div>

        <div className="space-y-3 md:col-span-6">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center justify-between text-xs">
              <label className="font-semibold text-slate-700">Geser Harga Pasar (P)</label>
              <span className="font-mono font-extrabold text-amber-800 tabular-nums">
                Rp{(price * 1000).toLocaleString('id-ID')}
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={40}
              step={5}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="mt-2 w-full accent-amber-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-2.5">
              <p className="text-[10px] font-semibold uppercase text-rose-700">Diminta (Qd)</p>
              <p className="mt-0.5 font-mono text-base font-extrabold text-rose-900 tabular-nums">{qd} unit</p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5">
              <p className="text-[10px] font-semibold uppercase text-emerald-700">Ditawarkan (Qs)</p>
              <p className="mt-0.5 font-mono text-base font-extrabold text-emerald-900 tabular-nums">{qs} unit</p>
            </div>
          </div>

          <div className={`rounded-lg border px-3 py-2 text-xs font-bold ${statusTone}`}>
            Status: {statusLabel}
          </div>
        </div>
      </div>
    </div>
  );
}

function PaymentFlowInteractiveVisual() {
  const methods = [
    {
      id: 'kartal',
      label: 'Uang Kartal (Tunai)',
      group: 'Tunai',
      speed: 'Instan di tempat',
      example: 'Beli sarapan atau jajan kecil di kantin sekolah',
      detail: 'Uang kertas dan uang logam resmi yang diedarkan Bank Indonesia. Mudah dipakai tanpa internet atau listrik, tetapi berisiko tercecer dalam jumlah besar.',
      biRole: 'BI mencetak, mengedarkan, dan menjaga keaslian fisik rupiah.',
    },
    {
      id: 'kertas',
      label: 'Cek & Bilyet Giro',
      group: 'Nontunai Berbasis Kertas',
      speed: 'Proses kliring bank',
      example: 'Pembayaran proyek atau kontrak perusahaan',
      detail: 'Surat perintah tertulis dari nasabah kepada bank untuk membayar atau memindahbukukan dana dari rekening giro.',
      biRole: 'BI mengatur aturan kliring nasional dan keamanan instrumen kertas.',
    },
    {
      id: 'kartu',
      label: 'Kartu Debit & Kredit',
      group: 'APMK (Berbasis Kartu)',
      speed: 'Detik (mesin EDC / online)',
      example: 'Belanja buku pelajaran atau kebutuhan bulanan keluarga',
      detail: 'Kartu debit langsung memotong saldo tabungan sendiri; kartu kredit memberi fasilitas talangan yang wajib dilunasi sesuai jatuh tempo.',
      biRole: 'BI menetapkan standar keamanan chip, PIN, dan perlindungan nasabah.',
    },
    {
      id: 'emoney',
      label: 'e-Money & e-Wallet',
      group: 'Uang Elektronik',
      speed: 'Detik (tap / aplikasi)',
      example: 'Bayar gerbang tol, parkir, atau pesan makan daring',
      detail: 'e-Money menyimpan nilai uang di chip kartu tanpa wajib koneksi internet saat tap; e-wallet menyimpan saldo secara digital di server aplikasi ponsel.',
      biRole: 'BI membatasi saldo maksimal dan mengawasi izin penerbit uang elektronik.',
    },
    {
      id: 'qris',
      label: 'QRIS Nasional',
      group: 'Inovasi Digital',
      speed: 'Real-time (detik)',
      example: 'Scan satu kode QR di kedai kopi & UMKM lokal',
      detail: 'Menyatukan beragam aplikasi bank dan dompet digital dalam satu kode QR sehingga pedagang cukup memasang satu stiker QR saja.',
      biRole: 'BI menetapkan standar nasional QRIS agar aman, lintas aplikasi, dan inklusif.',
    },
    {
      id: 'bifast',
      label: 'BI-FAST',
      group: 'Inovasi Digital',
      speed: 'Waktu nyata 24/7',
      example: 'Transfer kulakan bahan baku UMKM ke pemasok luar kota',
      detail: 'Infrastruktur transfer antarbank waktu nyata sepanjang hari dengan biaya lebih terjangkau, sangat membantu efisiensi arus kas masyarakat dan UMKM.',
      biRole: 'BI mengoperasikan langsung jaringan BI-FAST sebagai fasilitator utama.',
    },
  ] as const;

  const [selectedId, setSelectedId] = useState<(typeof methods)[number]['id']>('qris');
  const active = methods.find((m) => m.id === selectedId) || methods[0];

  return (
    <div className="rounded-xl border border-teal-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
            Eksplorasi Interaktif Alat Pembayaran &amp; Peran Bank Indonesia
          </p>
          <p className="text-[11px] text-slate-600">
            Pilih jenis alat pembayaran di bawah untuk membandingkan kecepatan, contoh penggunaan, dan peran pengawasan BI.
          </p>
        </div>
        <span className="text-[11px] font-medium text-teal-800">
          Aman · Efisien · Lancar · Andal
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilihan alat pembayaran">
        {methods.map((m) => {
          const isActive = m.id === selectedId;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedId(m.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 md:grid-cols-12">
        <div className="space-y-2 md:col-span-7">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
            <span className="font-semibold text-teal-800">{active.group}</span>
            <span aria-hidden="true">·</span>
            <span>Kecepatan: <strong className="text-slate-900">{active.speed}</strong></span>
          </div>
          <h5 className="text-sm font-extrabold text-slate-900">{active.label}</h5>
          <p className="text-xs leading-relaxed text-slate-700">{active.detail}</p>
        </div>
        <div className="space-y-2 border-t border-slate-200 pt-3 md:col-span-5 md:border-l md:border-t-0 md:pl-4 md:pt-0">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">Cocok Untuk</p>
            <p className="mt-0.5 text-xs font-medium text-slate-900">{active.example}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-teal-800">Peran Bank Indonesia</p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{active.biRole}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancialPillarsInteractiveVisual() {
  const pillars = [
    {
      code: 'BI',
      name: 'Bank Indonesia (Bank Sentral)',
      focus: 'Kestabilan nilai rupiah, sistem pembayaran, dan stabilitas makroprudensial.',
      card: 'border-teal-200 bg-teal-50/60',
      text: 'text-teal-900',
    },
    {
      code: 'OJK',
      name: 'Otoritas Jasa Keuangan',
      focus: 'Pengaturan, pengawasan, dan perlindungan konsumen perbankan, pasar modal, serta IKNB.',
      card: 'border-indigo-200 bg-indigo-50/60',
      text: 'text-indigo-900',
    },
    {
      code: 'LPS',
      name: 'Lembaga Penjamin Simpanan',
      focus: 'Menjamin simpanan nasabah di bank (syarat 3T) dan menjaga stabilitas sistem perbankan.',
      card: 'border-amber-200 bg-amber-50/60',
      text: 'text-amber-900',
    },
  ];

  const cases = [
    {
      id: 'investasi',
      scenario: 'Beredar aplikasi investasi daring yang menjanjikan untung pasti 50% setiap minggu.',
      answer: 'OJK' as const,
      explanation: 'Pengawasan sektor keuangan dan perlindungan konsumen dari investasi atau pinjaman ilegal adalah mandat utama OJK.',
    },
    {
      id: 'banktutup',
      scenario: 'Sebuah bank lokal dicabut izin usahanya sehingga nasabah khawatir uang tabungannya hilang.',
      answer: 'LPS' as const,
      explanation: 'LPS bertugas menjamin dan memproses pembayaran klaim simpanan nasabah yang memenuhi ketentuan 3T.',
    },
    {
      id: 'inflasi',
      scenario: 'Harga barang kebutuhan naik tinggi sehingga nilai tukar rupiah dan aturan QRIS perlu disesuaikan.',
      answer: 'BI' as const,
      explanation: 'Bank Indonesia memiliki tujuan tunggal memelihara kestabilan nilai rupiah serta mengatur sistem pembayaran nasional.',
    },
  ];

  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [guess, setGuess] = useState<'BI' | 'OJK' | 'LPS' | null>(null);
  const currentCase = cases[activeCaseIdx];
  const isCorrect = guess === currentCase.answer;

  return (
    <div className="rounded-xl border border-indigo-200 bg-white p-4 space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">
          3 Pilar Otoritas Sektor Keuangan &amp; Uji Kasus Cepat
        </p>
        <p className="text-[11px] text-slate-600">
          Pelajari mandat tiap lembaga, lalu tebak siapa yang bertugas menangani setiap situasi nyata di bawah.
        </p>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.code} className={`rounded-lg border p-3 space-y-1 ${p.card}`}>
            <p className={`text-xs font-extrabold ${p.text}`}>{p.code} · {p.name}</p>
            <p className="text-xs leading-relaxed text-slate-700">{p.focus}</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-700">
            Uji Pemahaman · Kasus {activeCaseIdx + 1} dari {cases.length}
          </p>
          <div className="flex items-center gap-1.5">
            {cases.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveCaseIdx(idx);
                  setGuess(null);
                }}
                className={`rounded border px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  idx === activeCaseIdx
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                Kasus {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs font-semibold leading-relaxed text-slate-900">
          &ldquo;{currentCase.scenario}&rdquo;
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {(['BI', 'OJK', 'LPS'] as const).map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setGuess(opt)}
              className={`rounded-lg border px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                guess === opt
                  ? opt === currentCase.answer
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-rose-700 bg-rose-700 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              Tugas {opt}
            </button>
          ))}
        </div>

        {guess && (
          <div
            className={`rounded-lg border px-3 py-2 text-xs ${
              isCorrect
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-amber-300 bg-amber-50 text-amber-950'
            }`}
          >
            <strong className="font-bold">
              {isCorrect ? `Tepat! Ini tugas ${currentCase.answer}. ` : `Kurang tepat — jawaban yang benar adalah ${currentCase.answer}. `}
            </strong>
            {currentCase.explanation}
          </div>
        )}
      </div>
    </div>
  );
}

function FinancialEcosystemInteractiveVisual() {
  const [tab, setTab] = useState<'bank' | 'iknb' | 'pasar_modal'>('bank');

  const content = {
    bank: {
      heading: 'Perbankan (Menghimpun & Menyalurkan Dana)',
      note: 'Diawasi oleh OJK (kesehatan bank) dan BI (sistem pembayaran), simpanan dijamin LPS sesuai ketentuan.',
      items: [
        {
          title: 'Bank Sentral (BI)',
          desc: 'Menjaga kestabilan nilai rupiah, kebijakan moneter, serta kelancaran sistem pembayaran.',
        },
        {
          title: 'Bank Umum (Konvensional & Syariah)',
          desc: 'Menyediakan tabungan, kredit, giro, QRIS, dan BI-FAST dengan sistem bunga atau bagi hasil.',
        },
        {
          title: 'Bank Perekonomian Rakyat (BPR)',
          desc: 'Fokus melayani tabungan dan pembiayaan bagi UMKM serta masyarakat di daerah sekitar.',
        },
      ],
    },
    iknb: {
      heading: 'Industri Keuangan Nonbank (IKNB)',
      note: 'Melengkapi layanan bank melalui pengelolaan risiko, jaminan hari tua, dan pembiayaan khusus.',
      items: [
        {
          title: 'Asuransi & Dana Pensiun',
          desc: 'Asuransi melindungi risiko tak terduga melalui premi; dana pensiun menyiapkan penghasilan masa tua.',
        },
        {
          title: 'Lembaga Pembiayaan (Leasing)',
          desc: 'Memfasilitasi pembelian kendaraan atau peralatan usaha secara bertahap/angsuran.',
        },
        {
          title: 'Pegadaian',
          desc: 'Menyalurkan pinjaman cepat berbasis agunan barang (misal emas) secara aman di bawah pengawasan OJK.',
        },
      ],
    },
    pasar_modal: {
      heading: 'Pasar Modal (Pendanaan & Investasi Jangka Panjang)',
      note: 'Mempertemukan emiten (pencari dana usaha) dengan investor (pemilik modal) secara transparan.',
      items: [
        {
          title: 'Saham',
          desc: 'Bukti kepemilikan modal atas perusahaan; imbal hasil berupa dividen dan kenaikan harga saham.',
        },
        {
          title: 'Obligasi',
          desc: 'Surat utang jangka menengah–panjang dari pemerintah atau perusahaan dengan kupon bunga rutin.',
        },
        {
          title: 'Reksa Dana',
          desc: 'Wadah investasi kolektif yang dikelola manajer investasi profesional sehingga ramah bagi pemula.',
        },
      ],
    },
  } as const;

  const active = content[tab];

  return (
    <div className="rounded-xl border border-emerald-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-900">
            Peta Ekosistem Intermediasi Jasa Keuangan Indonesia
          </p>
          <p className="text-[11px] text-slate-600">
            Pihak Surplus (Penabung/Investor) → Lembaga Jasa Keuangan → Pihak Defisit (UMKM/Usaha Produktif)
          </p>
        </div>
        <span className="text-[11px] font-medium text-emerald-800">
          Terhubung QRIS &amp; BI-FAST
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Kategori lembaga jasa keuangan">
        {(
          [
            ['bank', 'Perbankan (Bank)'],
            ['iknb', 'IKNB (Nonbank)'],
            ['pasar_modal', 'Pasar Modal'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === key
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/60 p-4">
        <div>
          <h5 className="text-sm font-extrabold text-slate-900">{active.heading}</h5>
          <p className="mt-0.5 text-xs text-slate-600">{active.note}</p>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {active.items.map((item) => (
            <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1">
              <p className="text-xs font-bold text-slate-900">{item.title}</p>
              <p className="text-xs leading-relaxed text-slate-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BusinessEntitiesInteractiveVisual() {
  const entities = [
    {
      id: 'bumn',
      label: 'BUMN',
      full: 'Badan Usaha Milik Negara',
      owner: 'Sebagian besar / 100% modal negara',
      forms: 'Perum & Persero (PT)',
      examples: 'PLN, KAI, Pertamina, Telkom',
      goal: 'Melayani hajat hidup orang banyak sekaligus memberi dividen negara.',
    },
    {
      id: 'bumd',
      label: 'BUMD',
      full: 'Badan Usaha Milik Daerah',
      owner: 'Modal pemerintah daerah (Provinsi/Kab/Kota)',
      forms: 'Perumda & Perseroda',
      examples: 'PDAM, Bank Pembangunan Daerah (BPD)',
      goal: 'Memenuhi kebutuhan lokal serta meningkatkan Pendapatan Asli Daerah (PAD).',
    },
    {
      id: 'bums',
      label: 'BUMS',
      full: 'Badan Usaha Milik Swasta',
      owner: 'Modal individu atau kelompok swasta',
      forms: 'Perseorangan, Firma, CV, dan PT',
      examples: 'Toko roti lokal, pabrik keripik, startup, perusahaan ritel',
      goal: 'Mencari keuntungan, berinovasi, membuka lapangan kerja, dan membayar pajak.',
    },
    {
      id: 'koperasi',
      label: 'Koperasi',
      full: 'Koperasi (Asas Kekeluargaan)',
      owner: 'Milik bersama para anggota (1 anggota = 1 suara)',
      forms: 'Koperasi Simpan Pinjam, Konsumen, Produsen, Pemasaran, Jasa',
      examples: 'Koperasi siswa sekolah, KUD petani',
      goal: 'Meningkatkan kesejahteraan anggota melalui RAT dan pembagian SHU yang adil.',
    },
  ] as const;

  const [activeId, setActiveId] = useState<(typeof entities)[number]['id']>('bumn');
  const active = entities.find((e) => e.id === activeId) || entities[0];

  const poac = [
    { code: 'P', title: 'Planning', note: 'Tetapkan target, anggaran & strategi.' },
    { code: 'O', title: 'Organizing', note: 'Bagi tugas & struktur tim jelas.' },
    { code: 'A', title: 'Actuating', note: 'Gerakkan & motivasi anggota.' },
    { code: 'C', title: 'Controlling', note: 'Evaluasi hasil & perbaiki deviasi.' },
  ];

  return (
    <div className="rounded-xl border border-teal-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
            Komparator 4 Badan Usaha &amp; Siklus Manajemen POAC
          </p>
          <p className="text-[11px] text-slate-600">
            Pilih jenis badan usaha untuk membandingkan kepemilikan, bentuk hukum, contoh, dan tujuannya.
          </p>
        </div>
        <span className="text-[11px] font-medium text-teal-800">Pasal 33 UUD 1945</span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Jenis badan usaha">
        {entities.map((e) => (
          <button
            key={e.id}
            type="button"
            role="tab"
            aria-selected={activeId === e.id}
            onClick={() => setActiveId(e.id)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeId === e.id
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {e.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <h5 className="text-sm font-extrabold text-slate-900">{active.full}</h5>
          <p className="text-xs leading-relaxed text-slate-700">{active.goal}</p>
        </div>
        <div className="space-y-1.5 text-xs text-slate-700">
          <p><strong className="text-slate-900">Kepemilikan:</strong> {active.owner}</p>
          <p><strong className="text-slate-900">Bentuk Hukum:</strong> {active.forms}</p>
          <p><strong className="text-slate-900">Contoh Nyata:</strong> {active.examples}</p>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-4">
        {poac.map((step) => (
          <div key={step.code} className="rounded-lg border border-slate-200 bg-slate-50/60 p-2.5">
            <p className="text-xs font-extrabold text-teal-900">{step.code} · {step.title}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-slate-600">{step.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function LorenzGiniInteractiveVisual() {
  const [gini, setGini] = useState(0.35);
  const exponent = (1 + gini) / Math.max(0.05, 1 - gini);

  // Build SVG path for Lorenz curve L(p) = p^exponent over 0..1
  const pad = 34;
  const size = 180;
  const pts: string[] = [];
  for (let i = 0; i <= 20; i++) {
    const p = i / 20;
    const lp = Math.pow(p, exponent);
    const x = pad + p * size;
    const y = pad + size - lp * size;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const curvePath = `M ${pts.join(' L ')}`;
  const areaPath = `M ${pad},${pad + size} L ${pts.join(' L ')} L ${pad + size},${pad} Z`;

  const bottom40 = Math.round(Math.pow(0.4, exponent) * 100);
  const top20 = Math.round((1 - Math.pow(0.8, exponent)) * 100);

  const statusText =
    gini < 0.3
      ? 'Ketimpangan Rendah (Distribusi Cukup Merata)'
      : gini <= 0.5
        ? 'Ketimpangan Sedang (Perlu Penguatan Pemerataan)'
        : 'Ketimpangan Tinggi (Kesenjangan Lebar)';
  const statusClass =
    gini < 0.3
      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
      : gini <= 0.5
        ? 'border-amber-300 bg-amber-50 text-amber-950'
        : 'border-rose-300 bg-rose-50 text-rose-950';

  const ladder = ['PDB (GDP)', 'PNB (GNP)', 'PNN (NNP)', 'NNI', 'PI', 'DI'];

  return (
    <div className="rounded-xl border border-emerald-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-900">
            Simulasi Interaktif Kurva Lorenz &amp; Koefisien Gini
          </p>
          <p className="text-[11px] text-slate-600">
            Geser Koefisien Gini untuk melihat perubahan lengkungan Kurva Lorenz dan porsi pendapatan warga.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1 text-[10px] font-semibold text-slate-600">
          {ladder.map((item, idx) => (
            <span key={item}>
              {item}
              {idx < ladder.length - 1 ? ' → ' : ''}
            </span>
          ))}
        </div>
      </div>

      <div className="grid items-center gap-4 md:grid-cols-12">
        <div className="flex justify-center md:col-span-6">
          <svg
            viewBox="0 0 250 245"
            className="h-56 w-full max-w-[260px] rounded-lg border border-slate-200 bg-slate-50/70"
            role="img"
            aria-label="Grafik Kurva Lorenz dan garis pemerataan sempurna"
          >
            {/* Square box & grid */}
            <rect x={pad} y={pad} width={size} height={size} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            {[0.25, 0.5, 0.75].map((t) => (
              <g key={t}>
                <line x1={pad + t * size} y1={pad} x2={pad + t * size} y2={pad + size} stroke="#F1F5F9" />
                <line x1={pad} y1={pad + t * size} x2={pad + size} y2={pad + t * size} stroke="#F1F5F9" />
              </g>
            ))}

            {/* Shaded inequality area */}
            <path d={areaPath} fill="#10B981" opacity="0.18" />

            {/* Diagonal 45 degree line */}
            <line
              x1={pad}
              y1={pad + size}
              x2={pad + size}
              y2={pad}
              stroke="#334155"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />

            {/* Lorenz Curve */}
            <path d={curvePath} fill="none" stroke="#047857" strokeWidth="2.5" />

            <text x={pad + size / 2} y={pad + size + 20} textAnchor="middle" fontSize="9" fill="#334155" fontWeight="700">
              % Kumulatif Penduduk
            </text>
            <text
              x={12}
              y={pad + size / 2}
              textAnchor="middle"
              fontSize="9"
              fill="#334155"
              fontWeight="700"
              transform={`rotate(-90 12 ${pad + size / 2})`}
            >
              % Kumulatif Pendapatan
            </text>
            <text x={pad + 8} y={pad + 14} fontSize="8" fill="#334155" fontWeight="600">
              Garis Merata (45°)
            </text>
            <text x={pad + size - 6} y={pad + size - 8} textAnchor="end" fontSize="8" fill="#047857" fontWeight="700">
              Kurva Lorenz
            </text>
          </svg>
        </div>

        <div className="space-y-3 md:col-span-6">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="gini-slider" className="font-semibold text-slate-700">
                Koefisien Gini
              </label>
              <span className="font-mono text-sm font-extrabold text-emerald-800 tabular-nums">
                {gini.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <input
              id="gini-slider"
              type="range"
              min={0.15}
              max={0.65}
              step={0.05}
              value={gini}
              onChange={(e) => setGini(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-700 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
              <p className="text-[10px] font-semibold uppercase text-slate-500">40% Penduduk Terbawah</p>
              <p className="mt-0.5 font-mono text-base font-extrabold text-slate-900 tabular-nums">
                {bottom40}%
              </p>
              <p className="text-[10px] text-slate-500">porsi pendapatan</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-2.5">
              <p className="text-[10px] font-semibold uppercase text-slate-500">20% Penduduk Teratas</p>
              <p className="mt-0.5 font-mono text-base font-extrabold text-amber-800 tabular-nums">
                {top20}%
              </p>
              <p className="text-[10px] text-slate-500">porsi pendapatan</p>
            </div>
          </div>

          <div className={`rounded-lg border px-3 py-2 text-xs font-semibold ${statusClass}`}>
            {statusText}
          </div>
        </div>
      </div>
    </div>
  );
}

function GrowthDevelopmentInteractiveVisual() {
  const [pdbPrev, setPdbPrev] = useState(12000);
  const [pdbCurr, setPdbCurr] = useState(12600);
  const growth = ((pdbCurr - pdbPrev) / Math.max(1, pdbPrev)) * 100;

  return (
    <div className="rounded-xl border border-sky-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-sky-900">
            Kalkulator Laju Pertumbuhan Ekonomi &amp; Pembanding Indikator Pembangunan
          </p>
          <p className="text-[11px] text-slate-600">
            Rumus: <span className="font-mono font-semibold">g = [(PDBt − PDBt−1) ÷ PDBt−1] × 100%</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setPdbPrev(12000);
            setPdbCurr(12600);
          }}
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          Reset ke Contoh Buku
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="pdb-prev" className="font-semibold text-slate-700">PDB Riil t−1</label>
            <span className="font-mono font-bold text-slate-900 tabular-nums">Rp{pdbPrev.toLocaleString('id-ID')} T</span>
          </div>
          <input
            id="pdb-prev"
            type="range"
            min={8000}
            max={16000}
            step={200}
            value={pdbPrev}
            onChange={(e) => setPdbPrev(Number(e.target.value))}
            className="mt-2 w-full accent-sky-700 cursor-pointer"
          />
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="pdb-curr" className="font-semibold text-slate-700">PDB Riil t</label>
            <span className="font-mono font-bold text-sky-900 tabular-nums">Rp{pdbCurr.toLocaleString('id-ID')} T</span>
          </div>
          <input
            id="pdb-curr"
            type="range"
            min={8000}
            max={18000}
            step={200}
            value={pdbCurr}
            onChange={(e) => setPdbCurr(Number(e.target.value))}
            className="mt-2 w-full accent-sky-700 cursor-pointer"
          />
        </div>
        <div
          className={`flex flex-col justify-center rounded-lg border p-3 ${
            growth >= 0
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
              : 'border-rose-300 bg-rose-50 text-rose-950'
          }`}
        >
          <p className="text-[10px] font-bold uppercase tracking-wide">Laju Pertumbuhan (g)</p>
          <p className="mt-0.5 font-mono text-xl font-extrabold tabular-nums">
            {growth >= 0 ? '+' : ''}
            {growth.toFixed(1).replace('.', ',')}%
          </p>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-1">
          <p className="text-xs font-bold text-slate-900">Indikator Pertumbuhan Ekonomi (Kuantitatif)</p>
          <p className="text-xs leading-relaxed text-slate-700">
            Fokus mengukur bertambahnya jumlah output barang &amp; jasa (PDB riil dan PNB riil) tanpa otomatis menilai pemerataan.
          </p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 space-y-1">
          <p className="text-xs font-bold text-emerald-950">Indikator Pembangunan Ekonomi (Multidimensi)</p>
          <p className="text-xs leading-relaxed text-emerald-950">
            Menilai kenaikan IPM (kesehatan, lama sekolah, standar hidup layak), penurunan angka kemiskinan, dan pemerataan fasilitas.
          </p>
        </div>
      </div>
    </div>
  );
}

function LaborUnemploymentInteractiveVisual() {
  const [workingAge, setWorkingAge] = useState(800);
  const [laborForce, setLaborForce] = useState(600);
  const [unemployed, setUnemployed] = useState(30);

  const safeLabor = Math.min(laborForce, workingAge);
  const safeUnemployed = Math.min(unemployed, safeLabor);
  const tpak = (safeLabor / Math.max(1, workingAge)) * 100;
  const tpt = (safeUnemployed / Math.max(1, safeLabor)) * 100;

  const cases = [
    {
      text: 'Karyawan pabrik beralih ke mesin otomatis sehingga keterampilan lama tidak lagi cocok.',
      answer: 'Struktural',
      solution: 'Solusi: pelatihan ulang (reskilling), vokasi, dan sertifikasi keahlian baru.',
    },
    {
      text: 'Lulusan baru sedang jeda 2 bulan menunggu panggilan wawancara kerja yang sesuai.',
      answer: 'Friksional',
      solution: 'Solusi: mempercepat informasi bursa kerja dan layanan pencocokan karier.',
    },
    {
      text: 'Petani kehilangan penghasilan sementara saat musim kemarau panjang di luar masa panen.',
      answer: 'Musiman',
      solution: 'Solusi: pelatihan usaha sampingan dan diversifikasi pengolahan hasil panen.',
    },
  ] as const;
  const [caseIdx, setCaseIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const activeCase = cases[caseIdx];

  return (
    <div className="rounded-xl border border-amber-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-amber-900">
            Kalkulator TPAK &amp; TPT serta Uji Jenis Pengangguran
          </p>
          <p className="text-[11px] text-slate-600">Satuan jumlah penduduk dalam ribuan jiwa.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setWorkingAge(800);
            setLaborForce(600);
            setUnemployed(30);
          }}
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          Reset
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="wa-slider" className="font-semibold text-slate-700">Usia Kerja (15+)</label>
            <span className="font-mono font-bold tabular-nums">{workingAge} rb</span>
          </div>
          <input
            id="wa-slider"
            type="range"
            min={400}
            max={1200}
            step={50}
            value={workingAge}
            onChange={(e) => setWorkingAge(Number(e.target.value))}
            className="mt-1.5 w-full accent-amber-600 cursor-pointer"
          />
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="lf-slider" className="font-semibold text-slate-700">Angkatan Kerja</label>
            <span className="font-mono font-bold tabular-nums">{safeLabor} rb</span>
          </div>
          <input
            id="lf-slider"
            type="range"
            min={200}
            max={workingAge}
            step={25}
            value={safeLabor}
            onChange={(e) => setLaborForce(Number(e.target.value))}
            className="mt-1.5 w-full accent-amber-600 cursor-pointer"
          />
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="un-slider" className="font-semibold text-slate-700">Pengangguran</label>
            <span className="font-mono font-bold text-rose-800 tabular-nums">{safeUnemployed} rb</span>
          </div>
          <input
            id="un-slider"
            type="range"
            min={0}
            max={Math.max(10, Math.round(safeLabor * 0.35))}
            step={5}
            value={safeUnemployed}
            onChange={(e) => setUnemployed(Number(e.target.value))}
            className="mt-1.5 w-full accent-rose-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-3">
          <p className="text-[10px] font-bold uppercase text-teal-800">TPAK (Partisipasi)</p>
          <p className="mt-0.5 font-mono text-lg font-extrabold text-teal-950 tabular-nums">
            {tpak.toFixed(1).replace('.', ',')}%
          </p>
        </div>
        <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3">
          <p className="text-[10px] font-bold uppercase text-rose-800">TPT (Pengangguran Terbuka)</p>
          <p className="mt-0.5 font-mono text-lg font-extrabold text-rose-950 tabular-nums">
            {tpt.toFixed(1).replace('.', ',')}%
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-700">
            Tebak Jenis Pengangguran · Kasus {caseIdx + 1}/{cases.length}
          </p>
          <div className="flex gap-1">
            {cases.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setCaseIdx(idx);
                  setPicked(null);
                }}
                className={`rounded border px-2 py-0.5 text-[10px] font-semibold cursor-pointer ${
                  caseIdx === idx ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs font-semibold text-slate-900">&ldquo;{activeCase.text}&rdquo;</p>
        <div className="flex flex-wrap gap-1.5">
          {['Struktural', 'Friksional', 'Musiman', 'Siklis'].map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setPicked(opt)}
              className={`rounded-lg border px-3 py-1 text-xs font-bold cursor-pointer ${
                picked === opt
                  ? opt === activeCase.answer
                    ? 'border-emerald-700 bg-emerald-700 text-white'
                    : 'border-rose-700 bg-rose-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {picked && (
          <p className="text-xs text-slate-800">
            <strong>{picked === activeCase.answer ? 'Benar! ' : `Jawaban tepat: ${activeCase.answer}. `}</strong>
            {activeCase.solution}
          </p>
        )}
      </div>
    </div>
  );
}

function InflationIhkInteractiveVisual() {
  const baseTotal = 14000 + 16000 + 28000 + 12000; // 70.000
  const [rice, setRice] = useState(14500);
  const [oil, setOil] = useState(16500);
  const [eggs, setEggs] = useState(29000);
  const [fuel, setFuel] = useState(12500);

  const currTotal = rice + oil + eggs + fuel;
  const ihk = (currTotal / baseTotal) * 100;
  const inflation = ihk - 100;

  const category =
    inflation < 0
      ? 'Deflasi (Harga Umum Turun)'
      : inflation < 10
        ? 'Inflasi Ringan (< 10%/thn)'
        : inflation < 30
          ? 'Inflasi Sedang (10%–30%/thn)'
          : 'Inflasi Berat (≥ 30%/thn)';
  const tone =
    inflation < 10
      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
      : inflation < 30
        ? 'border-amber-300 bg-amber-50 text-amber-950'
        : 'border-rose-300 bg-rose-50 text-rose-950';

  const items = [
    { id: 'rice', label: 'Beras (1 kg)', val: rice, set: setRice, base: 14000, min: 11000, max: 24000 },
    { id: 'oil', label: 'Minyak Goreng (1 L)', val: oil, set: setOil, base: 16000, min: 12000, max: 28000 },
    { id: 'eggs', label: 'Telur Ayam (1 kg)', val: eggs, set: setEggs, base: 28000, min: 22000, max: 45000 },
    { id: 'fuel', label: 'Transport / BBM (1 L)', val: fuel, set: setFuel, base: 12000, min: 9000, max: 24000 },
  ];

  return (
    <div className="rounded-xl border border-indigo-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">
            Simulasi Keranjang Belanja IHK &amp; Laju Inflasi
          </p>
          <p className="text-[11px] text-slate-600">
            Total tahun dasar (ΣP0): <span className="font-mono font-semibold">Rp70.000</span> (IHK dasar = 100)
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setRice(14000);
            setOil(16000);
            setEggs(28000);
            setFuel(12000);
          }}
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          Ke Harga Dasar (IHK = 100)
        </button>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {items.map((it) => (
          <div key={it.id} className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
            <div className="flex justify-between text-xs">
              <label htmlFor={`ihk-${it.id}`} className="font-semibold text-slate-700">{it.label}</label>
              <span className="font-mono font-bold text-indigo-900 tabular-nums">
                Rp{it.val.toLocaleString('id-ID')}
              </span>
            </div>
            <input
              id={`ihk-${it.id}`}
              type="range"
              min={it.min}
              max={it.max}
              step={500}
              value={it.val}
              onChange={(e) => it.set(Number(e.target.value))}
              className="mt-1.5 w-full accent-indigo-700 cursor-pointer"
            />
          </div>
        ))}
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="text-[10px] font-bold uppercase text-slate-500">Total Keranjang (ΣPn)</p>
          <p className="mt-0.5 font-mono text-base font-extrabold text-slate-900 tabular-nums">
            Rp{currTotal.toLocaleString('id-ID')}
          </p>
        </div>
        <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 p-3">
          <p className="text-[10px] font-bold uppercase text-indigo-800">IHK Tahun Berjalan</p>
          <p className="mt-0.5 font-mono text-base font-extrabold text-indigo-950 tabular-nums">
            {ihk.toFixed(1).replace('.', ',')}
          </p>
        </div>
        <div className={`rounded-lg border p-3 ${tone}`}>
          <p className="text-[10px] font-bold uppercase">Laju Inflasi</p>
          <p className="mt-0.5 font-mono text-base font-extrabold tabular-nums">
            {inflation >= 0 ? '+' : ''}
            {inflation.toFixed(1).replace('.', ',')}%
          </p>
          <p className="text-[10px] font-semibold">{category}</p>
        </div>
      </div>
    </div>
  );
}

function MonetaryFiscalInteractiveVisual() {
  const [scenario, setScenario] = useState<'inflasi' | 'lesu'>('inflasi');

  const data = {
    inflasi: {
      title: 'Kondisi: Inflasi Tinggi (Harga Melonjak)',
      stance: 'Kebijakan Kontraktif (Uang Ketat)',
      summary: 'Tujuan utamanya mengerem kelebihan permintaan dan menyerap uang beredar agar laju kenaikan harga kembali terkendali.',
      monetary: [
        'Operasi Pasar Terbuka: BI MENJUAL surat berharga untuk menyerap uang beredar.',
        'Politik Diskonto: BI MENAIKKAN suku bunga acuan agar masyarakat gemar menabung.',
        'GWM: BI MENAIKKAN cadangan kas minimum agar ekspansi kredit melambat.',
        'Imbauan Moral: Mengarahkan perbankan lebih selektif menyalurkan kredit konsumtif.',
      ],
      fiscal: [
        'Belanja Negara (APBN): Mengendalikan atau menunda belanja yang kurang prioritas.',
        'Perpajakan: Mengoptimalkan penerimaan pajak agar permintaan agregat mereda.',
        'Fungsi Stabilisasi: Menjaga daya beli kelompok rentan dengan subsidi tepat sasaran.',
      ],
      tone: 'border-amber-300 bg-amber-50/70 text-amber-950',
    },
    lesu: {
      title: 'Kondisi: Ekonomi Lesu (Pengangguran Naik)',
      stance: 'Kebijakan Ekspansif (Stimulus)',
      summary: 'Tujuan utamanya menghidupkan kembali konsumsi, investasi UMKM, dan lapangan kerja agar roda ekonomi kembali berputar.',
      monetary: [
        'Operasi Pasar Terbuka: BI MEMBELI surat berharga untuk menambah uang beredar.',
        'Politik Diskonto: BI MENURUNKAN suku bunga acuan agar kredit usaha lebih ringan.',
        'GWM: BI MENURUNKAN cadangan kas minimum agar likuiditas perbankan meningkat.',
        'Imbauan Moral: Mendorong bank aktif membiayai sektor produktif dan UMKM.',
      ],
      fiscal: [
        'Belanja Negara (APBN): Menambah anggaran infrastruktur padat karya dan bantuan sosial.',
        'Perpajakan: Memberikan insentif atau keringanan pajak bagi masyarakat dan UMKM.',
        'Fungsi Alokasi & Distribusi: Memperkuat sekolah, klinik desa, dan beasiswa siswa.',
      ],
      tone: 'border-emerald-300 bg-emerald-50/70 text-emerald-950',
    },
  } as const;

  const active = data[scenario];

  return (
    <div className="rounded-xl border border-indigo-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">
            Simulasi Koordinasi Kebijakan Moneter (BI) &amp; Fiskal (APBN)
          </p>
          <p className="text-[11px] text-slate-600">
            Pilih kondisi ekonomi untuk melihat arah langkah kontraktif atau ekspansif yang tepat.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih kondisi ekonomi">
          <button
            type="button"
            role="tab"
            aria-selected={scenario === 'inflasi'}
            onClick={() => setScenario('inflasi')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              scenario === 'inflasi'
                ? 'border-amber-700 bg-amber-700 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Inflasi Tinggi
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scenario === 'lesu'}
            onClick={() => setScenario('lesu')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              scenario === 'lesu'
                ? 'border-emerald-700 bg-emerald-700 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            Ekonomi Lesu
          </button>
        </div>
      </div>

      <div className={`rounded-lg border px-3.5 py-2.5 text-xs ${active.tone}`}>
        <strong className="font-bold">{active.title} — {active.stance}. </strong>
        {active.summary}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-3.5 space-y-2">
          <p className="text-xs font-extrabold text-indigo-950">Instrumen Moneter (Bank Indonesia)</p>
          <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-800">
            {active.monetary.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-teal-200 bg-teal-50/50 p-3.5 space-y-2">
          <p className="text-xs font-extrabold text-teal-950">Instrumen Fiskal (Pemerintah · APBN/APBD)</p>
          <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-800">
            {active.fiscal.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function InternationalTradeInteractiveVisual() {
  const [exportsUsd, setExportsUsd] = useState(240);
  const [importsUsd, setImportsUsd] = useState(205);
  const [rate, setRate] = useState(16000);

  const balanceUsd = exportsUsd - importsUsd;
  const balanceRpTrillion = (balanceUsd * rate) / 1000;
  const statusLabel =
    balanceUsd > 0
      ? `Surplus Perdagangan (+US$${balanceUsd} M)`
      : balanceUsd < 0
        ? `Defisit Perdagangan (US$${balanceUsd} M)`
        : 'Neraca Perdagangan Seimbang (US$0)';
  const statusClass =
    balanceUsd > 0
      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
      : balanceUsd < 0
        ? 'border-rose-300 bg-rose-50 text-rose-950'
        : 'border-slate-300 bg-slate-50 text-slate-900';

  return (
    <div className="rounded-xl border border-sky-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-sky-900">
            Kalkulator Neraca Perdagangan &amp; Kurs Valuta Asing (Devisa)
          </p>
          <p className="text-[11px] text-slate-600">
            Rumus: <span className="font-mono font-semibold">Neraca Perdagangan = Ekspor (X) − Impor (M)</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setExportsUsd(240);
            setImportsUsd(205);
            setRate(16000);
          }}
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          Reset ke Contoh Buku
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="exp-slider" className="font-semibold text-slate-700">Ekspor (X)</label>
            <span className="font-mono font-bold text-emerald-800 tabular-nums">US${exportsUsd} M</span>
          </div>
          <input
            id="exp-slider"
            type="range"
            min={100}
            max={350}
            step={5}
            value={exportsUsd}
            onChange={(e) => setExportsUsd(Number(e.target.value))}
            className="mt-1.5 w-full accent-emerald-700 cursor-pointer"
          />
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="imp-slider" className="font-semibold text-slate-700">Impor (M)</label>
            <span className="font-mono font-bold text-rose-800 tabular-nums">US${importsUsd} M</span>
          </div>
          <input
            id="imp-slider"
            type="range"
            min={100}
            max={350}
            step={5}
            value={importsUsd}
            onChange={(e) => setImportsUsd(Number(e.target.value))}
            className="mt-1.5 w-full accent-rose-600 cursor-pointer"
          />
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="rate-slider" className="font-semibold text-slate-700">Kurs Rp/US$</label>
            <span className="font-mono font-bold text-sky-900 tabular-nums">Rp{rate.toLocaleString('id-ID')}</span>
          </div>
          <input
            id="rate-slider"
            type="range"
            min={14000}
            max={18000}
            step={250}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="mt-1.5 w-full accent-sky-700 cursor-pointer"
          />
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        <div className={`rounded-lg border p-3 ${statusClass}`}>
          <p className="text-[10px] font-bold uppercase">Status Neraca Perdagangan</p>
          <p className="mt-0.5 text-sm font-extrabold tabular-nums">{statusLabel}</p>
        </div>
        <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3">
          <p className="text-[10px] font-bold uppercase text-sky-800">Setara Nilai Rupiah</p>
          <p className="mt-0.5 font-mono text-sm font-extrabold text-sky-950 tabular-nums">
            {balanceRpTrillion >= 0 ? '+' : ''}
            Rp{Math.round(balanceRpTrillion).toLocaleString('id-ID')} Triliun
          </p>
        </div>
      </div>
    </div>
  );
}

function GrowthTheoriesRostowInteractiveVisual() {
  const theories = [
    {
      id: 'klasik',
      label: 'Klasik (Smith & Ricardo)',
      core: 'Spesialisasi tenaga kerja, akumulasi modal, dan batas lahan.',
      detail: 'Adam Smith menyoroti pembagian kerja yang mempercepat output. David Ricardo menambahkan peringatan hukum diminishing returns saat jumlah penduduk menekan keterbatasan lahan.',
    },
    {
      id: 'neoklasik',
      label: 'Neoklasik (Solow–Swan)',
      core: 'Modal, tenaga kerja, dan lompatan teknologi.',
      detail: 'Dalam jangka panjang, pertumbuhan ekonomi berkelanjutan paling kuat didorong oleh kemajuan teknologi, inovasi digital, dan peningkatan kualitas SDM—bukan sekadar menambah modal fisik.',
    },
    {
      id: 'rostow',
      label: 'Historis (W.W. Rostow)',
      core: '5 tahap evolusi masyarakat menuju kesejahteraan tinggi.',
      detail: 'Negara berkembang bergerak bertahap dari ekonomi agraris tradisional menuju prakondisi lepas landas, lepas landas (take-off), kedewasaan teknologi, hingga konsumsi tinggi.',
    },
  ] as const;

  const stages = [
    { step: '1', name: 'Tradisional', desc: 'Mayoritas penduduk bertani dengan alat sederhana; produksi untuk konsumsi sendiri.' },
    { step: '2', name: 'Prakondisi Lepas Landas', desc: 'Muncul infrastruktur jalan, pendidikan, dan semangat wirausaha.' },
    { step: '3', name: 'Lepas Landas (Take-Off)', desc: 'Investasi produktif dan industri manufaktur tumbuh pesat secara mandiri.' },
    { step: '4', name: 'Menuju Kedewasaan', desc: 'Teknologi modern merata di berbagai sektor dan ekspor bernilai tambah.' },
    { step: '5', name: 'Konsumsi Tinggi', desc: 'Pendapatan per kapita tinggi; masyarakat fokus pada kualitas hidup & layanan.' },
  ];

  const [theoryId, setTheoryId] = useState<(typeof theories)[number]['id']>('rostow');
  const [stageIdx, setStageIdx] = useState(2);
  const activeTheory = theories.find((t) => t.id === theoryId) || theories[0];

  return (
    <div className="rounded-xl border border-teal-200 bg-white p-4 space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
          Eksplorasi Interaktif Teori Pertumbuhan &amp; 5 Tahap W.W. Rostow
        </p>
        <p className="text-[11px] text-slate-600">
          Bandingkan tiga mazhab utama teori pertumbuhan ekonomi dan jelajahi ciri tiap tahapan Rostow.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih teori pertumbuhan ekonomi">
        {theories.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={theoryId === t.id}
            onClick={() => setTheoryId(t.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              theoryId === t.id
                ? 'border-teal-700 bg-teal-700 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
        <p className="text-xs font-extrabold text-slate-900">{activeTheory.label} — {activeTheory.core}</p>
        <p className="text-xs leading-relaxed text-slate-700">{activeTheory.detail}</p>
      </div>

      <div className="space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-700">
          Tangga 5 Tahap Pertumbuhan W.W. Rostow (klik tahap):
        </p>
        <div className="grid gap-1.5 sm:grid-cols-5">
          {stages.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setStageIdx(idx)}
              className={`rounded-lg border p-2 text-left transition-colors cursor-pointer ${
                idx === stageIdx
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <p className="text-[10px] font-bold opacity-85">Tahap {s.step}</p>
              <p className="text-xs font-bold leading-snug">{s.name}</p>
            </button>
          ))}
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-3.5 py-2.5 text-xs text-emerald-950">
          <strong>Tahap {stages[stageIdx].step} ({stages[stageIdx].name}): </strong>
          {stages[stageIdx].desc}
        </div>
      </div>
    </div>
  );
}

function TradePolicyBopInteractiveVisual() {
  const policies = [
    {
      id: 'tarif',
      label: 'Tarif (Bea Masuk)',
      target: 'Proteksi Impor',
      effect: 'Menambah penerimaan pajak negara dan menaikkan harga barang impor agar produk lokal tetap kompetitif.',
      caution: 'Jika terlalu tinggi, konsumen membayar lebih mahal dan negara mitra bisa membalas tarif serupa.',
    },
    {
      id: 'kuota',
      label: 'Kuota Impor',
      target: 'Proteksi Impor',
      effect: 'Membatasi volume fisik barang impor masuk sehingga pasokan produsen lokal terlindungi.',
      caution: 'Bila stok domestik kurang, kelangkaan sementara dapat mendorong kenaikan harga pasar.',
    },
    {
      id: 'subsidi',
      label: 'Subsidi Ekspor',
      target: 'Dorongan Ekspor',
      effect: 'Menekan biaya produksi eksportir dalam negeri sehingga produk lebih bersaing di pasar internasional.',
      caution: 'Membutuhkan anggaran APBN yang terukur agar tepat sasaran.',
    },
    {
      id: 'larangan',
      label: 'Larangan Impor',
      target: 'Proteksi Ketat',
      effect: 'Menghentikan impor komoditas tertentu demi alasan kesehatan, lingkungan, atau perlindungan industri strategis.',
      caution: 'Harus diimbangi kesiapan pasokan dalam negeri yang memadai.',
    },
    {
      id: 'dumping',
      label: 'Politik Dumping',
      target: 'Strategi Ekspor Agresif',
      effect: 'Menjual produk di pasar luar negeri lebih murah daripada di pasar domestik untuk menguasai pangsa pasar.',
      caution: 'Berisiko memicu tuduhan persaingan tidak sehat (anti-dumping) dan sanksi negara tujuan.',
    },
  ] as const;

  const [policyId, setPolicyId] = useState<(typeof policies)[number]['id']>('tarif');
  const active = policies.find((p) => p.id === policyId) || policies[0];

  const bopItems = [
    { title: 'Transaksi Berjalan', desc: 'Ekspor–impor barang, jasa (wisata/angkut), pendapatan primer & transfer berjalan.' },
    { title: 'Modal & Finansial', desc: 'Investasi asing langsung (FDI), surat berharga, dan pinjaman lintas negara.' },
    { title: 'Cadangan Devisa', desc: 'Posisi valuta asing dan emas yang dikelola Bank Indonesia untuk stabilitas eksternal.' },
  ];

  return (
    <div className="rounded-xl border border-sky-200 bg-white p-4 space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-sky-900">
          Eksplorasi Kebijakan Perdagangan Internasional &amp; Struktur Neraca Pembayaran (BOP)
        </p>
        <p className="text-[11px] text-slate-600">
          Klik instrumen kebijakan untuk memahami tujuan, dampak positif, dan catatan risikonya.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Instrumen kebijakan perdagangan">
        {policies.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={policyId === p.id}
            onClick={() => setPolicyId(p.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              policyId === p.id
                ? 'border-sky-700 bg-sky-700 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 md:grid-cols-2">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-sky-800">{active.target}</p>
          <p className="text-xs font-extrabold text-slate-900">{active.label}</p>
          <p className="text-xs leading-relaxed text-slate-700">{active.effect}</p>
        </div>
        <div className="rounded-md border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
          <p className="font-bold text-amber-900">Hal yang Perlu Diwaspadai</p>
          <p className="mt-0.5 leading-relaxed">{active.caution}</p>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {bopItems.map((b) => (
          <div key={b.title} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1">
            <p className="text-xs font-bold text-slate-900">{b.title}</p>
            <p className="text-xs leading-relaxed text-slate-600">{b.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TradingAccountingCycleInteractiveVisual() {
  const stages = [
    {
      num: 1,
      title: 'Bukti & Jurnal Khusus',
      summary: 'Bukti transaksi (faktur, kuitansi, nota kredit) dipilah ke 4 jurnal khusus dan jurnal umum.',
      detail: 'Jurnal Pembelian & Penjualan khusus kredit; Pengeluaran & Penerimaan Kas untuk arus uang; Jurnal Umum untuk retur kredit.',
    },
    {
      num: 2,
      title: 'Buku Besar Utama & Pembantu',
      summary: 'Rekapitulasi total jurnal khusus diposting ke buku besar utama; rincian nama pihak ke buku besar pembantu.',
      detail: 'Buku Besar Pembantu Piutang memantau saldo tiap pelanggan, sedangkan Buku Besar Pembantu Utang memantau tiap pemasok.',
    },
    {
      num: 3,
      title: 'Penyesuaian & Neraca Lajur',
      summary: 'Susun neraca saldo, sesuaikan nilai persediaan barang dagang akhir, lalu rapikan di kertas kerja 10 kolom.',
      detail: 'Penyesuaian persediaan dilakukan dengan pendekatan Ikhtisar Laba/Rugi atau metode Harga Pokok Penjualan (HPP).',
    },
    {
      num: 4,
      title: 'Laporan Keuangan & Penutup',
      summary: 'Terbitkan Laba Rugi (hitung HPP), Perubahan Modal, Neraca, Arus Kas, lalu nolkan akun nominal.',
      detail: 'Diakhiri Neraca Saldo Setelah Penutupan agar saldo akun riil (aset, utang, modal) siap masuk periode baru.',
    },
  ] as const;

  const sampleTx = [
    {
      id: 'beli-kredit',
      text: 'Membeli barang dagang Rp8.000.000 dari PT Sinar secara kredit (2/10, n/30).',
      journal: 'Jurnal Pembelian',
      debit: 'Pembelian Rp8.000.000',
      credit: 'Utang Dagang Rp8.000.000',
      note: 'Masuk Jurnal Pembelian karena berupa pembelian barang dagang secara kredit (faktur beli).',
    },
    {
      id: 'jual-tunai',
      text: 'Menjual perlengkapan tulis kepada pelanggan Rp2.500.000 dibayar tunai.',
      journal: 'Jurnal Penerimaan Kas',
      debit: 'Kas Rp2.500.000',
      credit: 'Penjualan Rp2.500.000',
      note: 'Masuk Jurnal Penerimaan Kas karena ada aliran uang masuk langsung dari penjualan tunai.',
    },
    {
      id: 'jual-kredit',
      text: 'Menjual barang dagang Rp5.000.000 kepada Koperasi Maju secara kredit.',
      journal: 'Jurnal Penjualan',
      debit: 'Piutang Dagang Rp5.000.000',
      credit: 'Penjualan Rp5.000.000',
      note: 'Masuk Jurnal Penjualan karena khusus transaksi penjualan barang dagang secara kredit.',
    },
    {
      id: 'bayar-utang',
      text: 'Membayar ongkos angkut pembelian Rp300.000 dan beban listrik Rp450.000 tunai.',
      journal: 'Jurnal Pengeluaran Kas',
      debit: 'Beban Angkut & Listrik Rp750.000',
      credit: 'Kas Rp750.000',
      note: 'Masuk Jurnal Pengeluaran Kas karena menyebabkan arus uang kas keluar.',
    },
    {
      id: 'retur-kredit',
      text: 'Mengembalikan barang dagang rusak senilai Rp600.000 atas pembelian kredit.',
      journal: 'Jurnal Umum (Memorial)',
      debit: 'Utang Dagang Rp600.000',
      credit: 'Retur Pembelian & PH Rp600.000',
      note: 'Retur kredit tidak melibatkan kas maupun pembelian/penjualan baru sehingga dicatat di Jurnal Umum.',
    },
  ] as const;

  const [stageNum, setStageNum] = useState<number>(1);
  const [txId, setTxId] = useState<(typeof sampleTx)[number]['id']>('beli-kredit');
  const activeStage = stages.find((s) => s.num === stageNum) || stages[0];
  const activeTx = sampleTx.find((t) => t.id === txId) || sampleTx[0];

  return (
    <div className="rounded-xl border border-teal-200 bg-white p-4 space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
          Simulasi Siklus Akuntansi &amp; Klasifikator Jurnal Khusus Perusahaan Dagang
        </p>
        <p className="text-[11px] text-slate-600">
          Pilih tahapan siklus untuk melihat alur pembukuan, lalu klik contoh bukti transaksi untuk mengecek jurnal khusus dan posisi debit/kreditnya.
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Tahapan siklus akuntansi">
        {stages.map((st) => {
          const isActive = st.num === stageNum;
          return (
            <button
              key={st.num}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setStageNum(st.num)}
              className={`rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <p className={`text-[10px] font-semibold ${isActive ? 'text-teal-100' : 'text-teal-700'}`}>
                Tahap {st.num}
              </p>
              <p className="mt-0.5 text-xs font-bold leading-snug">{st.title}</p>
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
        <p className="text-xs font-extrabold text-slate-900">
          Tahap {activeStage.num}: {activeStage.title}
        </p>
        <p className="text-xs leading-relaxed text-slate-700">{activeStage.summary}</p>
        <p className="text-xs leading-relaxed text-slate-600">{activeStage.detail}</p>
      </div>

      <div className="space-y-2 border-t border-slate-200 pt-3">
        <p className="text-xs font-bold text-slate-900">Uji Klasifikasi Bukti Transaksi ke Jurnal Khusus:</p>
        <div className="flex flex-wrap gap-1.5">
          {sampleTx.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTxId(t.id)}
              className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer ${
                txId === t.id
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {t.journal.replace('Jurnal ', '')}
            </button>
          ))}
        </div>
        <div className="grid gap-3 rounded-lg border border-teal-200 bg-teal-50/50 p-3.5 md:grid-cols-12">
          <div className="md:col-span-6 space-y-1">
            <p className="text-[11px] font-semibold text-teal-800">Contoh Transaksi</p>
            <p className="text-xs font-bold text-slate-900">{activeTx.text}</p>
            <p className="text-xs leading-relaxed text-slate-700">{activeTx.note}</p>
          </div>
          <div className="md:col-span-6 grid gap-2 sm:grid-cols-2">
            <div className="rounded-md border border-slate-200 bg-white p-2.5">
              <p className="text-[10px] font-semibold text-slate-500">Posisi Debit</p>
              <p className="mt-0.5 font-mono text-xs font-bold text-emerald-800 tabular-nums">{activeTx.debit}</p>
            </div>
            <div className="rounded-md border border-slate-200 bg-white p-2.5">
              <p className="text-[10px] font-semibold text-slate-500">Posisi Kredit</p>
              <p className="mt-0.5 font-mono text-xs font-bold text-sky-800 tabular-nums">{activeTx.credit}</p>
            </div>
            <div className="sm:col-span-2 text-[11px] font-semibold text-slate-700">
              Buku tujuan: <span className="text-teal-800 font-bold">{activeTx.journal}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApbnApbdFiscalInteractiveVisual() {
  const [scope, setScope] = useState<'apbn' | 'apbd'>('apbn');
  const [revenue, setRevenue] = useState<number>(2800);
  const [spending, setSpending] = useState<number>(3050);

  const balance = revenue - spending;
  const unitLabel = scope === 'apbn' ? 'Triliun' : 'Miliar';
  const statusLabel =
    balance > 0 ? 'SURPLUS ANGGARAN' : balance < 0 ? 'DEFISIT ANGGARAN' : 'ANGGARAN BERIMBANG';
  const statusColor =
    balance > 0
      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
      : balance < 0
        ? 'border-amber-200 bg-amber-50 text-amber-900'
        : 'border-sky-200 bg-sky-50 text-sky-900';
  const statusHint =
    balance > 0
      ? 'Pendapatan melebihi belanja. Cocok dipakai saat inflasi tinggi (kebijakan fiskal kontraktif) atau untuk cadangan utang.'
      : balance < 0
        ? 'Belanja melebihi pendapatan (ekspansif). Sering digunakan secara terukur untuk memacu infrastruktur dan daya beli saat ekonomi melambat.'
        : 'Total pendapatan tepat sama dengan total belanja sehingga tidak menimbulkan selisih pembiayaan tambahan.';

  const maxBar = Math.max(revenue, spending, 1);
  const pillars =
    scope === 'apbn'
      ? [
          { title: 'Penerimaan Perpajakan', desc: 'PPh, PPN, PBB sektor tertentu, bea masuk/keluar, dan cukai (porsi terbesar).' },
          { title: 'PNBP & Hibah', desc: 'Royalti SDA, dividen BUMN, tarif layanan publik kementerian, serta hibah sah.' },
          { title: 'Belanja & TKDD', desc: 'Belanja pemerintah pusat (pegawai, modal, subsidi, bansos) dan transfer ke daerah.' },
        ]
      : [
          { title: 'Pendapatan Asli Daerah (PAD)', desc: 'Pajak daerah (restoran, hotel, kendaraan, PBB-P2), retribusi, dan laba BUMD.' },
          { title: 'Dana Perimbangan', desc: 'Dana Bagi Hasil (DBH), Dana Alokasi Umum (DAU), dan Dana Alokasi Khusus (DAK).' },
          { title: 'Belanja Pembangunan Lokal', desc: 'Perbaikan jalan desa–kota, sekolah, puskesmas, irigasi, dan penguatan UMKM daerah.' },
        ];

  return (
    <div className="rounded-xl border border-indigo-200 bg-white p-4 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">
            Simulator Kebijakan Fiskal: Struktur &amp; Saldo APBN vs APBD
          </p>
          <p className="text-[11px] text-slate-600">
            Bandingkan skala nasional dan daerah, lalu atur pendapatan dan belanja untuk melihat posisi surplus, berimbang, atau defisit.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1" role="tablist" aria-label="Pilih lingkup anggaran">
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'apbn'}
            onClick={() => {
              setScope('apbn');
              setRevenue(2800);
              setSpending(3050);
            }}
            className={`rounded-md px-3 py-1 text-xs font-bold cursor-pointer ${
              scope === 'apbn' ? 'bg-white text-indigo-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            APBN (Nasional)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'apbd'}
            onClick={() => {
              setScope('apbd');
              setRevenue(1800);
              setSpending(1800);
            }}
            className={`rounded-md px-3 py-1 text-xs font-bold cursor-pointer ${
              scope === 'apbd' ? 'bg-white text-indigo-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            APBD (Daerah)
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-6 space-y-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
              <label htmlFor="fiscal-rev">Total Pendapatan ({scope.toUpperCase()})</label>
              <span className="font-mono font-bold text-emerald-700 tabular-nums">
                Rp{revenue.toLocaleString('id-ID')} {unitLabel}
              </span>
            </div>
            <input
              id="fiscal-rev"
              type="range"
              min={scope === 'apbn' ? 1500 : 800}
              max={scope === 'apbn' ? 4000 : 3000}
              step={scope === 'apbn' ? 50 : 50}
              value={revenue}
              onChange={(e) => setRevenue(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-600 cursor-pointer"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
              <label htmlFor="fiscal-exp">Total Belanja ({scope.toUpperCase()})</label>
              <span className="font-mono font-bold text-amber-700 tabular-nums">
                Rp{spending.toLocaleString('id-ID')} {unitLabel}
              </span>
            </div>
            <input
              id="fiscal-exp"
              type="range"
              min={scope === 'apbn' ? 1500 : 800}
              max={scope === 'apbn' ? 4000 : 3000}
              step={scope === 'apbn' ? 50 : 50}
              value={spending}
              onChange={(e) => setSpending(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-600 cursor-pointer"
            />
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center gap-2 text-[11px]">
              <span className="w-20 font-medium text-slate-600">Pendapatan</span>
              <div className="h-3 flex-1 overflow-hidden rounded bg-slate-200">
                <div
                  className="h-full w-full bg-emerald-600 transition-transform origin-left duration-150"
                  style={{ transform: `scaleX(${revenue / maxBar})` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px]">
              <span className="w-20 font-medium text-slate-600">Belanja</span>
              <div className="h-3 flex-1 overflow-hidden rounded bg-slate-200">
                <div
                  className="h-full w-full bg-amber-600 transition-transform origin-left duration-150"
                  style={{ transform: `scaleX(${spending / maxBar})` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={`md:col-span-6 flex flex-col justify-between rounded-lg border p-3.5 ${statusColor}`}>
          <div className="space-y-1">
            <p className="text-[11px] font-bold tracking-wide">{statusLabel}</p>
            <p className="font-mono text-xl font-extrabold tabular-nums">
              {balance >= 0 ? '+' : '−'}Rp{Math.abs(balance).toLocaleString('id-ID')} {unitLabel}
            </p>
            <p className="text-xs leading-relaxed opacity-90">{statusHint}</p>
          </div>
          <p className="mt-3 border-t border-current/15 pt-2 text-[11px] font-medium">
            {scope === 'apbn'
              ? 'Disusun Presiden & disahkan bersama DPR menjadi UU APBN.'
              : 'Disusun Kepala Daerah & disahkan bersama DPRD menjadi Perda APBD.'}
          </p>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {pillars.map((item) => (
          <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1">
            <p className="text-xs font-bold text-slate-900">{item.title}</p>
            <p className="text-xs leading-relaxed text-slate-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function IntlCoopFxInteractiveVisual() {
  const coopLevels = [
    {
      id: 'bilateral',
      label: 'Bilateral (2 Negara)',
      examples: 'IJEPA (Indonesia–Jepang), IA-CEPA (Indonesia–Australia)',
      role: 'Kesepakatan langsung dua negara untuk menurunkan tarif ekspor–impor komoditas pilihan, investasi pabrik, dan pertukaran tenaga kerja terampil.',
    },
    {
      id: 'regional',
      label: 'Regional (Kawasan)',
      examples: 'ASEAN / AFTA / AEC, APEC (Asia-Pasifik), Uni Eropa',
      role: 'Mengintegrasikan pasar satu kawasan agar produk lokal bergerak bebas tarif, memperkuat rantai pasok regional, dan meningkatkan daya tarik investasi.',
    },
    {
      id: 'multilateral',
      label: 'Multilateral (Global)',
      examples: 'WTO, IMF, Bank Dunia (World Bank), PBB / UNCTAD',
      role: 'WTO mengatur aturan dagang & sengketa lintas dunia; IMF menjaga stabilitas moneter & neraca pembayaran; Bank Dunia membiayai pembangunan dan pengentasan kemiskinan.',
    },
  ] as const;

  const [coopId, setCoopId] = useState<(typeof coopLevels)[number]['id']>('regional');
  const [fxRate, setFxRate] = useState<number>(16000);
  const activeCoop = coopLevels.find((c) => c.id === coopId) || coopLevels[0];

  const baseRate = 16000;
  const txUsd = 5000;
  const totalIdr = txUsd * fxRate;
  const diffIdr = txUsd * (fxRate - baseRate);
  const fxStatus =
    fxRate < baseRate ? 'RUPIAH APRESIASI (MENGUAT)' : fxRate > baseRate ? 'RUPIAH DEPRESIASI (MELEMAH)' : 'KURS ACUAN STABIL';
  const fxBadgeClass =
    fxRate < baseRate
      ? 'border-sky-200 bg-sky-50 text-sky-900'
      : fxRate > baseRate
        ? 'border-amber-200 bg-amber-50 text-amber-900'
        : 'border-emerald-200 bg-emerald-50 text-emerald-900';

  return (
    <div className="rounded-xl border border-sky-200 bg-white p-4 space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-sky-900">
          Eksplorasi Kerja Sama Ekonomi Internasional &amp; Simulasi Kurs Valuta Asing
        </p>
        <p className="text-[11px] text-slate-600">
          Bandingkan bentuk kerja sama bilateral, regional, dan multilateral, lalu geser kurs US$1 terhadap Rupiah untuk melihat dampaknya pada ekspor dan impor.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Bentuk kerja sama ekonomi internasional">
        {coopLevels.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={coopId === c.id}
            onClick={() => setCoopId(c.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              coopId === c.id
                ? 'border-sky-700 bg-sky-700 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 space-y-1">
        <p className="text-xs font-extrabold text-slate-900">{activeCoop.label}</p>
        <p className="text-[11px] font-semibold text-sky-800">Contoh: {activeCoop.examples}</p>
        <p className="text-xs leading-relaxed text-slate-700">{activeCoop.role}</p>
      </div>

      <div className="grid gap-3 border-t border-slate-200 pt-3 md:grid-cols-12">
        <div className="md:col-span-6 space-y-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
            <label htmlFor="fx-rate-slider">Simulasi Kurs US$1 ke Rupiah</label>
            <span className="font-mono font-bold text-slate-900 tabular-nums">
              Rp{fxRate.toLocaleString('id-ID')}
            </span>
          </div>
          <input
            id="fx-rate-slider"
            type="range"
            min={14500}
            max={17500}
            step={250}
            value={fxRate}
            onChange={(e) => setFxRate(Number(e.target.value))}
            className="w-full accent-sky-700 cursor-pointer"
          />
          <p className="text-[11px] text-slate-600">
            Basis simulasi transaksi US$5.000 (contoh: ekspor kopi lokal vs impor alat laboratorium).
          </p>
        </div>

        <div className={`md:col-span-6 rounded-lg border p-3.5 space-y-1.5 ${fxBadgeClass}`}>
          <p className="text-[11px] font-bold tracking-wide">{fxStatus}</p>
          <p className="font-mono text-lg font-extrabold tabular-nums">
            US$5.000 = Rp{totalIdr.toLocaleString('id-ID')}
          </p>
          <p className="text-xs leading-relaxed opacity-90">
            {diffIdr === 0
              ? 'Sesuai kurs acuan Rp16.000. Eksportir dan importir dapat merencanakan harga dengan tenang.'
              : diffIdr > 0
                ? `Eksportir kopi menerima Rp${Math.abs(diffIdr).toLocaleString('id-ID')} lebih besar, tetapi importir barang modal membayar Rp${Math.abs(diffIdr).toLocaleString('id-ID')} lebih mahal.`
                : `Importir alat lab menghemat Rp${Math.abs(diffIdr).toLocaleString('id-ID')}, sementara pendapatan rupiah eksportir turun Rp${Math.abs(diffIdr).toLocaleString('id-ID')}.`}
          </p>
        </div>
      </div>
    </div>
  );
}

function HppInteractiveVisual({
  hppData,
  theme,
}: {
  hppData?: BahanAjarHppData;
  theme: FieldTheme;
}) {
  const [batchSize, setBatchSize] = useState(hppData?.batchSize || 20);
  const [marginPerUnit, setMarginPerUnit] = useState(hppData?.marginPerUnit || 5000);

  useEffect(() => {
    if (hppData) {
      setBatchSize(hppData.batchSize);
      setMarginPerUnit(hppData.marginPerUnit);
    }
  }, [hppData]);

  const calc = useMemo(() => {
    if (!hppData) return null;
    const totalVar = batchSize * hppData.variableCostPerUnit;
    const totalCost = hppData.fixedCost + totalVar;
    const hppPerUnit = totalCost / Math.max(1, batchSize);
    const sellingPrice = hppPerUnit + marginPerUnit;
    const revenue = sellingPrice * batchSize;
    const profit = revenue - totalCost;
    const contributionMargin = Math.max(1, sellingPrice - hppData.variableCostPerUnit);
    const bepUnits = Math.ceil(hppData.fixedCost / contributionMargin);
    const bepRupiah = bepUnits * sellingPrice;
    const fixedPct = totalCost > 0 ? Math.round((hppData.fixedCost / totalCost) * 100) : 0;
    return {
      totalVar,
      totalCost,
      hppPerUnit,
      sellingPrice,
      revenue,
      profit,
      bepUnits,
      bepRupiah,
      contributionMargin,
      fixedPct,
    };
  }, [hppData, batchSize, marginPerUnit]);

  if (!hppData || !calc) return null;

  return (
    <div className={`rounded-xl border ${theme.softBorder} bg-white p-4 space-y-4`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calculator className={`h-4 w-4 ${theme.accentText}`} />
          <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
            Simulasi Interaktif HPP, Harga Jual &amp; Proyeksi Laba
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setBatchSize(hppData.batchSize);
            setMarginPerUnit(hppData.marginPerUnit);
          }}
          className="rounded border border-slate-300 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          Reset ke Contoh Buku
        </button>
      </div>

      {/* Interactive sliders */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <label className="font-semibold text-slate-700">Jumlah Produksi</label>
            <span className="font-mono font-bold text-slate-900 tabular-nums">
              {batchSize} {hppData.unitLabel}
            </span>
          </div>
          <input
            type="range"
            min={Math.max(5, Math.floor(hppData.batchSize * 0.4))}
            max={Math.ceil(hppData.batchSize * 2.5)}
            step={1}
            value={batchSize}
            onChange={(e) => setBatchSize(Number(e.target.value))}
            className="mt-2 w-full accent-emerald-700 cursor-pointer"
          />
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between text-xs">
            <label className="font-semibold text-slate-700">Target Laba / Unit</label>
            <span className="font-mono font-bold text-emerald-700 tabular-nums">
              {formatRupiah(marginPerUnit)}
            </span>
          </div>
          <input
            type="range"
            min={1000}
            max={Math.max(15000, hppData.marginPerUnit * 3)}
            step={500}
            value={marginPerUnit}
            onChange={(e) => setMarginPerUnit(Number(e.target.value))}
            className="mt-2 w-full accent-emerald-700 cursor-pointer"
          />
        </div>
      </div>

      {/* KPI results */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          <p className="text-[10px] font-semibold uppercase text-slate-500">HPP / Unit</p>
          <p className="mt-0.5 font-mono text-sm font-extrabold text-slate-900 tabular-nums">
            {formatRupiah(calc.hppPerUnit)}
          </p>
        </div>
        <div className="rounded-lg border border-sky-200 bg-sky-50 p-2.5">
          <p className="text-[10px] font-semibold uppercase text-sky-700">Harga Jual</p>
          <p className="mt-0.5 font-mono text-sm font-extrabold text-sky-900 tabular-nums">
            {formatRupiah(calc.sellingPrice)}
          </p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5">
          <p className="text-[10px] font-semibold uppercase text-amber-700">BEP (Titik Impas)</p>
          <p className="mt-0.5 font-mono text-sm font-extrabold text-amber-900 tabular-nums">
            {calc.bepUnits} unit
          </p>
          <p className="text-[9.5px] font-medium text-amber-800 tabular-nums">
            ≈ {formatRupiah(calc.bepRupiah)}
          </p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5">
          <p className="text-[10px] font-semibold uppercase text-emerald-700">Proyeksi Laba</p>
          <p className="mt-0.5 font-mono text-sm font-extrabold text-emerald-900 tabular-nums">
            {formatRupiah(calc.profit)}
          </p>
        </div>
      </div>

      {/* Exact BEP Formula Callout */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-700">
        <span className="font-bold text-slate-900">Rumus BEP Unit: </span>
        <span className="font-mono">
          Biaya Tetap ÷ (Harga Jual − Biaya Variabel/unit)
        </span>{' '}
        ={' '}
        <span className="font-mono font-semibold text-amber-900">
          {formatRupiah(hppData.fixedCost)} ÷ {formatRupiah(calc.contributionMargin)} = {calc.bepUnits} unit
        </span>
      </div>

      {/* Visual Cost Proportion Bar */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap justify-between gap-2 text-[11px] font-medium text-slate-600">
          <span>
            Biaya Tetap: <strong className="text-slate-900">{formatRupiah(hppData.fixedCost)}</strong> ({calc.fixedPct}%)
          </span>
          <span>
            Biaya Variabel: <strong className="text-slate-900">{formatRupiah(calc.totalVar)}</strong> ({100 - calc.fixedPct}%)
          </span>
          <span>
            Total Modal: <strong className="text-slate-900">{formatRupiah(calc.totalCost)}</strong>
          </span>
        </div>
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full transition-all duration-200"
            style={{ width: `${calc.fixedPct}%`, backgroundColor: theme.hexPrimary }}
          />
          <div
            className="h-full transition-all duration-200"
            style={{ width: `${100 - calc.fixedPct}%`, backgroundColor: theme.hexSecondary }}
          />
        </div>
      </div>

      {/* Cost breakdown table for baseline example */}
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
            <tr>
              <th className="px-3 py-2">Rincian Biaya Contoh Buku ({hppData.batchSize} {hppData.unitLabel})</th>
              <th className="px-3 py-2">Jenis</th>
              <th className="px-3 py-2 text-right">Nominal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {hppData.breakdown.map((row, idx) => (
              <tr key={idx}>
                <td className="px-3 py-1.5 text-slate-800">{row.item}</td>
                <td className="px-3 py-1.5">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      row.category === 'Tetap'
                        ? 'bg-slate-100 text-slate-700'
                        : 'bg-emerald-50 text-emerald-800'
                    }`}
                  >
                    {row.category}
                  </span>
                </td>
                <td className="px-3 py-1.5 text-right font-mono font-semibold text-slate-900 tabular-nums">
                  {formatRupiah(row.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MarketingEvalVisual({
  marketingData,
  theme,
}: {
  marketingData?: BahanAjarMarketingData;
  theme: FieldTheme;
}) {
  if (!marketingData) return null;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Megaphone className={`h-4 w-4 ${theme.accentText}`} />
          <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
            Saluran Pemasaran Langsung (Direct Selling)
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {marketingData.channels.map((ch, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-xs text-slate-800"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>{ch}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-emerald-700" />
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-900">
            Matriks Evaluasi Hasil Usaha (3 Aspek)
          </p>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {marketingData.evaluation.map((ev) => (
            <div
              key={ev.aspect}
              className="rounded-lg border border-slate-200 bg-white p-3 space-y-1"
            >
              <span
                className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold text-white ${
                  ev.aspect === 'Pasar'
                    ? 'bg-sky-700'
                    : ev.aspect === 'Teknis'
                      ? 'bg-amber-600'
                      : 'bg-emerald-700'
                }`}
              >
                Aspek {ev.aspect}
              </span>
              <p className="text-xs font-bold text-slate-900">{ev.indicator}</p>
              <p className="text-[11px] leading-relaxed text-slate-600">{ev.target}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SwotMatrixVisual({ swotData }: { swotData?: BahanAjarSwotData }) {
  if (!swotData) return null;
  const quadrants: Array<{
    code: string;
    label: string;
    items: string[];
    boxClass: string;
    badgeClass: string;
  }> = [
    {
      code: 'S',
      label: 'Strength (Kekuatan)',
      items: swotData.strength,
      boxClass: 'border-emerald-200 bg-emerald-50/60',
      badgeClass: 'bg-emerald-700 text-white',
    },
    {
      code: 'W',
      label: 'Weakness (Kelemahan)',
      items: swotData.weakness,
      boxClass: 'border-amber-200 bg-amber-50/60',
      badgeClass: 'bg-amber-600 text-white',
    },
    {
      code: 'O',
      label: 'Opportunity (Peluang)',
      items: swotData.opportunity,
      boxClass: 'border-sky-200 bg-sky-50/60',
      badgeClass: 'bg-sky-700 text-white',
    },
    {
      code: 'T',
      label: 'Threat (Ancaman)',
      items: swotData.threat,
      boxClass: 'border-rose-200 bg-rose-50/60',
      badgeClass: 'bg-rose-600 text-white',
    },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-800">
        Matriks Analisis SWOT Usaha
      </p>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {quadrants.map((q) => (
          <div key={q.code} className={`rounded-lg border p-3 space-y-1.5 ${q.boxClass}`}>
            <div className="flex items-center gap-2">
              <span className={`flex h-5 w-5 items-center justify-center rounded text-[11px] font-extrabold ${q.badgeClass}`}>
                {q.code}
              </span>
              <span className="text-xs font-bold text-slate-900">{q.label}</span>
            </div>
            <ul className="list-disc space-y-0.5 pl-4 text-[11.5px] leading-relaxed text-slate-800">
              {q.items.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportChecklistVisual({
  checklist,
  theme,
}: {
  checklist?: string[];
  theme: FieldTheme;
}) {
  if (!checklist || checklist.length === 0) return null;
  return (
    <div className={`rounded-xl border ${theme.softBorder} ${theme.softBg} p-4 space-y-2.5`}>
      <div className="flex items-center gap-2">
        <ClipboardList className={`h-4 w-4 ${theme.accentText}`} />
        <p className={`text-xs font-bold uppercase tracking-wide ${theme.accentText}`}>
          Panduan Struktur Laporan Kegiatan Usaha
        </p>
      </div>
      <div className="space-y-1.5">
        {checklist.map((item, idx) => (
          <div
            key={idx}
            className="flex items-start gap-2 rounded-lg border border-white bg-white px-3 py-2 text-xs text-slate-800"
          >
            <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold text-white ${theme.accentBg}`}>
              {idx + 1}
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface PkwuBookReaderViewProps {
  module: BahanAjarModule;
  hideFooterReflection?: boolean;
}

export function PkwuBookReaderView({
  module,
  hideFooterReflection = false,
}: PkwuBookReaderViewProps) {
  const field = module.bookField || 'Kerajinan';
  const isPkwuBook = module.subjectName === 'Prakarya dan Kewirausahaan';
  const isArtBook = module.subjectName === 'Seni Budaya';
  const isEconBook = module.subjectName === 'Ekonomi';
  const isBindoBook = module.subjectName === 'Bahasa Indonesia';
  const isPaiBook = module.subjectName === 'Pendidikan Agama Islam';
  const isPknBook = module.subjectName === 'Pendidikan Pancasila/PKn';
  const isFisikaBook = module.subjectName === 'Fisika';
  const isBiologiBook = module.subjectName === 'Biologi';
  const theme = FIELD_THEMES[field];
  const [activeChapterIdx, setActiveChapterIdx] = useState<number | 'all'>('all');

  useEffect(() => {
    setActiveChapterIdx('all');
  }, [module.id]);

  const visibleSections =
    activeChapterIdx === 'all'
      ? module.sections.map((sec, idx) => ({ sec, idx }))
      : [{ sec: module.sections[activeChapterIdx], idx: activeChapterIdx }].filter((x) => Boolean(x.sec));

  return (
    <div className="space-y-5">
      {/* Sampul Buku Bergambar Editorial */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid md:grid-cols-12">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 md:col-span-5 md:aspect-auto md:min-h-[260px]">
            <PkwuCoverImage
              coverKey={module.coverKey}
              coverImage={module.coverImage}
              illustration={module.illustration}
              field={module.bookField}
              alt={`Ilustrasi buku bacaan ${module.subjectName} ${field}: ${module.title}`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`rounded px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${theme.badgeClass}`}>
                  {isPkwuBook ? `Bidang ${field}` : field}
                </span>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                  Kelas {module.bookGrade || 'X'} · {module.fase} · Semester {module.semester}
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                  <Clock className="h-3 w-3" />
                  <span>±{module.estimatedMinutes} menit baca</span>
                </span>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {module.bookTheme || module.chapterLabel}
                </p>
                <h3 className="mt-1 text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">
                  {module.title}
                </h3>
              </div>

              <p className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                {module.bookSubtitle || module.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 text-[11px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 text-emerald-800 border border-emerald-200">
                <Sparkles className="h-3 w-3" />
                <span>
                  {isArtBook
                    ? 'Buku Bacaan Bergambar + Analisis Estetika'
                    : isEconBook
                      ? 'Buku Bacaan Bergambar + Konsep & Diagram Interaktif'
                      : isBindoBook
                        ? 'Buku Bacaan Bergambar + Bedah Teks & Sastra'
                        : isPaiBook
                          ? 'Buku Bacaan Bergambar + Dalil, Akhlak & Refleksi'
                          : isPknBook
                            ? 'Buku Bacaan Bergambar + Pancasila & Akhlak Bernegara'
                            : isFisikaBook
                              ? 'Buku Bacaan Bergambar + Konsep, Rumus & Aplikasi'
                              : isBiologiBook
                                ? 'Buku Bacaan Bergambar + Kehidupan, Alam & Eksperimen'
                                : isPkwuBook
                                  ? 'Buku Bacaan Bergambar + Simulasi HPP'
                                  : `Buku Bacaan Bergambar · ${module.subjectName}`}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2.5 py-1 text-slate-700 border border-slate-200">
                <Award className="h-3 w-3" />
                <span>
                  {isArtBook
                    ? `${module.sections.length} Bab Apresiasi & Kreasi`
                    : isEconBook
                      ? `${module.sections.length} Sub-Bab Inti Ekonomi`
                      : isBindoBook
                        ? `${module.sections.length} Bagian Teks & Analisis`
                        : isPaiBook
                          ? `${module.sections.length} Bagian Kajian & Hikmah`
                          : isPknBook
                            ? `${module.sections.length} Bagian Wawasan & Nilai`
                            : isFisikaBook
                              ? `${module.sections.length} Bagian Konsep & Eksplorasi`
                              : isBiologiBook
                                ? `${module.sections.length} Bagian Konsep & Hayati`
                                : isPkwuBook
                                  ? '5 Bab Inti Kewirausahaan'
                                  : `${module.sections.length} Bagian Materi Inti`}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pengantar & Tujuan Pembelajaran */}
      <div className="grid gap-3 md:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 md:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-700">
            Pengantar Buku
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
            {module.summary}
          </p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 md:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-wide text-emerald-900">
            Tujuan Pembelajaran
          </p>
          <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-emerald-950">
            {module.learningObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Navigasi Bab */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveChapterIdx('all')}
          className={`rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
            activeChapterIdx === 'all'
              ? `${theme.accentBg} border-transparent text-white`
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          Semua Bab ({module.sections.length})
        </button>
        {module.sections.map((sec, idx) => {
          const shortTitle = sec.heading.replace(/^\d+\.\s*/, '').split('&')[0].trim();
          const isSelected = activeChapterIdx === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveChapterIdx(idx)}
              className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                isSelected
                  ? `${theme.accentBg} border-transparent text-white`
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {idx + 1}. {shortTitle.length > 22 ? `${shortTitle.slice(0, 22)}…` : shortTitle}
            </button>
          );
        })}
      </div>

      {/* Isi Bab Bergambar + Infografis */}
      <div className="space-y-6">
        {visibleSections.map(({ sec, idx }) => (
          <section
            key={idx}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white ${theme.accentBg}`}>
                  {idx + 1}
                </span>
                <h4 className="text-sm font-extrabold text-slate-900 sm:text-base">
                  {sec.heading.replace(/^\d+\.\s*/, '')}
                </h4>
              </div>
              <p className="max-w-[75ch] text-xs leading-relaxed text-slate-700 whitespace-pre-line sm:text-[13.5px]">
                {sec.body}
              </p>
            </div>

            {sec.visualKey === 'wirausaha' && (
              <div className="space-y-4">
                <WirausahaVisual highlights={sec.highlights} theme={theme} />
                <SwotMatrixVisual swotData={module.swotData} />
              </div>
            )}
            {sec.visualKey === '6m' && (
              <SixMVisual sixMData={module.sixMData} theme={theme} />
            )}
            {sec.visualKey === 'produksi_k3' && (
              <div className="space-y-4">
                <ProductionK3Visual steps={module.productionSteps} theme={theme} />
                <PackagingLevelsVisual packagingLevels={module.packagingLevels} theme={theme} />
              </div>
            )}
            {sec.visualKey === 'hpp' && (
              <HppInteractiveVisual hppData={module.hppData} theme={theme} />
            )}
            {sec.visualKey === 'pemasaran' && (
              <div className="space-y-4">
                <MarketingEvalVisual marketingData={module.marketingData} theme={theme} />
                <ReportChecklistVisual checklist={module.reportChecklist} theme={theme} />
              </div>
            )}

            {!sec.visualKey && sec.highlights && sec.highlights.length > 0 && (
              <div className={`grid gap-2 sm:grid-cols-2 ${sec.highlights.length >= 3 ? 'lg:grid-cols-3' : ''}`}>
                {sec.highlights.map((pt, hIdx) => (
                  <div
                    key={hIdx}
                    className={`flex items-start gap-2 rounded-lg border ${theme.softBorder} ${theme.softBg} px-3 py-2 text-xs font-medium text-slate-800`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[10px] font-bold text-white ${theme.accentBg}`}
                    >
                      {hIdx + 1}
                    </span>
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            )}

            {sec.imageCaption && (
              <p className="text-[11px] italic text-slate-500">
                Gambar {idx + 1}: {sec.imageCaption}
              </p>
            )}
          </section>
        ))}
      </div>

      {/* Diagram Interaktif Ekonomi (Circular Flow, Kurva Ekuilibrium, Pembayaran & Sektor Keuangan) */}
      {module.econDiagram === 'circular_flow' && <CircularFlowVisual />}
      {module.econDiagram === 'equilibrium' && <EquilibriumInteractiveVisual />}
      {module.econDiagram === 'payment_flow' && <PaymentFlowInteractiveVisual />}
      {module.econDiagram === 'financial_pillars' && <FinancialPillarsInteractiveVisual />}
      {module.econDiagram === 'financial_ecosystem' && <FinancialEcosystemInteractiveVisual />}
      {module.econDiagram === 'business_entities' && <BusinessEntitiesInteractiveVisual />}
      {module.econDiagram === 'lorenz_gini' && <LorenzGiniInteractiveVisual />}
      {module.econDiagram === 'growth_development' && <GrowthDevelopmentInteractiveVisual />}
      {module.econDiagram === 'labor_unemployment' && <LaborUnemploymentInteractiveVisual />}
      {module.econDiagram === 'inflation_ihk' && <InflationIhkInteractiveVisual />}
      {module.econDiagram === 'monetary_fiscal' && <MonetaryFiscalInteractiveVisual />}
      {module.econDiagram === 'international_trade' && <InternationalTradeInteractiveVisual />}
      {module.econDiagram === 'growth_theories_rostow' && <GrowthTheoriesRostowInteractiveVisual />}
      {module.econDiagram === 'trade_policy_bop' && <TradePolicyBopInteractiveVisual />}
      {module.econDiagram === 'trading_accounting_cycle' && <TradingAccountingCycleInteractiveVisual />}
      {module.econDiagram === 'apbn_apbd_fiscal' && <ApbnApbdFiscalInteractiveVisual />}
      {module.econDiagram === 'intl_coop_fx' && <IntlCoopFxInteractiveVisual />}

      {/* Ringkasan Tahapan & Analisis Estetika (Buku Seni Budaya & Ekonomi) */}
      {module.artCards && module.artCards.length > 0 && (
        <div className={`rounded-xl border ${theme.softBorder} bg-white p-4 space-y-3`}>
          <p className={`text-[11px] font-bold uppercase tracking-wide ${theme.accentText}`}>
            {isArtBook
              ? 'Peta Konsep Inti & Pendekatan Analisis Karya'
              : 'Ringkasan Konsep Kunci Bab Ini'}
          </p>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {module.artCards.map((card, cIdx) => (
              <div
                key={cIdx}
                className={`rounded-lg border ${theme.softBorder} ${theme.softBg} p-3 space-y-1.5`}
              >
                <span className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold text-white ${theme.accentBg}`}>
                  {card.badge}
                </span>
                <p className="text-xs font-bold text-slate-900">{card.title}</p>
                <p className="text-xs leading-relaxed text-slate-700">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Glosarium & Konsep Kunci */}
      {module.keyConcepts.length > 0 && (
        <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-sky-900">
            Kamus Mini &amp; Konsep Kunci
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {module.keyConcepts.map((kc, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-sky-200/80 bg-white px-3 py-2 text-xs"
              >
                <p className="font-bold text-sky-900">{kc.term}</p>
                <p className="mt-0.5 leading-relaxed text-slate-700">{kc.definition}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Studi Kasus Nyata */}
      {module.workedExample && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-900">
            <Lightbulb className="h-3.5 w-3.5" />
            <span>
              {isArtBook
                ? 'Contoh Apresiasi & Analisis Karya Nyata'
                : isEconBook
                  ? 'Contoh Kasus & Latihan Perhitungan Ekonomi'
                  : isBindoBook
                    ? 'Contoh Bedah Teks & Kaidah Kebahasaan'
                    : isPaiBook
                      ? 'Contoh Penerapan & Teladan Kehidupan'
                      : isPknBook
                        ? 'Contoh Pengamalan & Teladan Warga Negara'
                        : isFisikaBook
                          ? 'Contoh Soal & Penerapan Teknologi'
                          : isBiologiBook
                            ? 'Studi Kasus & Aplikasi Biologi'
                            : isPkwuBook
                              ? 'Contoh Studi Kasus Perhitungan Nyata'
                              : `Contoh Penerapan & Latihan · ${module.subjectName}`}
            </span>
          </p>
          <p className="text-xs leading-relaxed text-amber-950 whitespace-pre-line sm:text-[13px]">
            {module.workedExample}
          </p>
        </div>
      )}

      {/* Refleksi & Tugas Mandiri (untuk tampilan pratinjau Guru; di Ruang Murid ada form pengumpulan sendiri) */}
      {!hideFooterReflection && (
        <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-4 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wide text-violet-900">
            Refleksi Pemahaman &amp; Tugas Praktik Siswa
          </p>
          <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-violet-950">
            {module.reflectionQuestions.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ol>
          <div className="mt-2 rounded-lg border border-violet-200 bg-white p-3 text-xs leading-relaxed text-violet-950">
            <span className="font-bold text-violet-900">Tugas Mandiri: </span>
            {module.practiceTask}
          </div>
        </div>
      )}
    </div>
  );
}
