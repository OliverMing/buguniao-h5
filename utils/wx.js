import config from "./config";

const share = {
	title:'国融证券',
	desc:'诊断研报领取，仅限50个名额，先到先得！',
	link:window.location.href,
	imgUrl:window.location.href + '/static/logo.jpg'
}

export default{
    initWxConfig(firstInit = false,callback) {
        return new Promise((resolve,reject) => {
           let url = encodeURIComponent(window.location.href);
           uni.request({
           	url:`${config.baseUrl}/Anp/getWehcatConfig?pathurl=${url}`,
			// url:`http://localhost:65012/Anp/getWehcatConfig?pathurl=${url}`,
           	success:({ data }) => {
           		let apiList = [
           		    'updateAppMessageShareData',                    
           		    'updateTimelineShareData'
           		];
           		let { appId,nonceStr,timestamp,signature } = data.data;
           		let info = {
           		    debug: false,
           		    appId,
           		    nonceStr,
           		    timestamp,
           		    signature,
           		    jsApiList: apiList,
           		};
				
           		uni.$wx.config(info);
           		
           		uni.$wx.error(err => { 
           			console.log(err);
           		});
           		
           		uni.$wx.ready(res => {
           		    diyParamsBySahre()
           		    resolve();
           		});
           	}
           });
        })
    },
}

const diyParamsBySahre = (params) => {
    let p = JSON.parse(JSON.stringify(share)); 
    if(params) Object.assign(p,params);
    uni.$wx.updateAppMessageShareData(p);
    uni.$wx.updateTimelineShareData(p);
}