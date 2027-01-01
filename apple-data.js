/* Apple 数据
   1) packs   ：源自「新套餐26新品12.11更新xlsx(1).xlsx」工作表「12.10更新版」
                total=零售总价，price=套餐价/活动价，items[].retail=零售价，items[].rec=录单价
   2) devices ：Apple 官网在售机型 + 教育优惠查询全量容量/内存档位（2026-12-31 核对）
                opts[].cap=容量/表壳，mem=运行/统一内存，price=官网价，edu=教育优惠额，after=教育优惠价
   3) DG 优惠 ：DG_RULES 按机型规则从官网价直减固定金额，写入 opts[].dg（2027-01-01 核对）
*/
var PRICE_DATE = '2026-12-31';
var APPLE_SITE = 'https://www.apple.com.cn/shop';

var APPLE_CATS = [
  {
    id: "iphone",
    name: "iPhone",
    site: "https://www.apple.com.cn/shop/buy-iphone",
    devices: [
      {
        "name": "iPhone 18 Pro · 6.3英寸",
        "url": "https://www.apple.com.cn/shop/buy-iphone/iphone-18-pro",
        "opts": [
          {
            "cap": "256GB",
            "price": 9999
          },
          {
            "cap": "512GB",
            "price": 11999
          },
          {
            "cap": "1TB",
            "price": 15499
          },
          {
            "cap": "2TB",
            "price": 20499
          }
        ]
      },
      {
        "name": "iPhone 18 Pro Max · 6.9英寸",
        "url": "https://www.apple.com.cn/shop/buy-iphone/iphone-18-pro",
        "opts": [
          {
            "cap": "256GB",
            "price": 10999
          },
          {
            "cap": "512GB",
            "price": 12999
          },
          {
            "cap": "1TB",
            "price": 16499
          },
          {
            "cap": "2TB",
            "price": 21499
          }
        ]
      },
      {
        "name": "iPhone Duo · 折叠 7.6英寸",
        "url": "https://www.apple.com.cn/shop/buy-iphone/iphone-duo",
        "opts": [
          {
            "cap": "256GB",
            "price": 15999
          },
          {
            "cap": "512GB",
            "price": 17999
          },
          {
            "cap": "1TB",
            "price": 21499
          },
          {
            "cap": "2TB",
            "price": 26499
          }
        ]
      },
      {
        "name": "iPhone Air · 6.5英寸",
        "url": "https://www.apple.com.cn/shop/buy-iphone/iphone-air",
        "opts": [
          {
            "cap": "256GB",
            "price": 8799
          },
          {
            "cap": "512GB",
            "price": 10799
          },
          {
            "cap": "1TB",
            "price": 14299
          }
        ]
      },
      {
        "name": "iPhone 17 · 6.3英寸",
        "url": "https://www.apple.com.cn/shop/buy-iphone/iphone-17",
        "opts": [
          {
            "cap": "256GB",
            "price": 6799
          },
          {
            "cap": "512GB",
            "price": 8799
          }
        ]
      },
      {
        "name": "iPhone 17e · 6.1英寸",
        "url": "https://www.apple.com.cn/shop/buy-iphone/iphone-17e",
        "opts": [
          {
            "cap": "256GB",
            "price": 5299
          },
          {
            "cap": "512GB",
            "price": 7299
          }
        ]
      },
      {
        "name": "iPhone 16 · 6.1英寸",
        "url": "https://www.apple.com.cn/shop/buy-iphone/iphone-16",
        "opts": [
          {
            "cap": "128GB",
            "price": 5999
          }
        ]
      }
    ],
    packs: [
      {
        "id": "ip1", "name": "iPhone 套餐一 · 四件套", "total": 796, "price": 596, "note": "单品上手动修改",
        "items": [
          { "n": "贝尔金45W充电器", "retail": 199, "rec": 149 },
          { "n": "全品牌保护壳", "retail": 199, "rec": 149 },
          { "n": "全品牌屏幕膜", "retail": 199, "rec": 149 },
          { "n": "全品牌镜头膜", "retail": 199, "rec": 149 }
        ]
      },
      {
        "id": "ip2", "name": "iPhone 套餐二 · 折叠屏四件套", "total": 896, "price": 696, "note": "单品上手动修改",
        "items": [
          { "n": "贝尔金45W充电器", "retail": 199, "rec": 149 },
          { "n": "全品牌保护壳", "retail": 299, "rec": 249 },
          { "n": "全品牌屏幕膜（外屏）", "retail": 199, "rec": 149 },
          { "n": "全品牌屏幕膜（内屏）", "retail": 199, "rec": 149 }
        ]
      },
      {
        "id": "ip3", "name": "iPhone 套餐三 · 移动电源四件套", "total": 996, "price": 746, "note": "单品上手动修改",
        "items": [
          { "n": "全品牌移动电源", "retail": 399, "rec": 299 },
          { "n": "贝尔金45W充电器", "retail": 199, "rec": 149 },
          { "n": "全品牌保护壳", "retail": 199, "rec": 149 },
          { "n": "全品牌屏幕膜", "retail": 199, "rec": 149 }
        ]
      },
      {
        "id": "ip4", "name": "iPhone 套餐四 · AirTag 四件套", "total": 846, "price": 596, "note": "单品上手动修改",
        "items": [
          { "n": "AirTag", "retail": 249, "rec": 149 },
          { "n": "全品牌保护壳", "retail": 199, "rec": 149 },
          { "n": "全品牌屏幕膜", "retail": 199, "rec": 149 },
          { "n": "贝尔金45W充电器", "retail": 199, "rec": 149 }
        ]
      }
    ]
  },
  {
    id: "ipad",
    name: "iPad",
    site: "https://www.apple.com.cn/shop/buy-ipad",
    devices: [
      {
        "name": "iPad Pro 11英寸",
        "url": "https://www.apple.com.cn/shop/buy-ipad/ipad-pro",
        "opts": [
          {
            "cap": "256GB",
            "price": 10799,
            "edu": 900,
            "after": 9899,
            "mem": "12GB",
            "net": "wifi"
          },
          {
            "cap": "512GB",
            "price": 12499,
            "edu": 900,
            "after": 11599,
            "mem": "12GB",
            "net": "wifi"
          },
          {
            "cap": "1TB",
            "price": 15899,
            "edu": 900,
            "after": 14999,
            "mem": "16GB",
            "net": "wifi"
          },
          {
            "cap": "1TB · 纳米纹理",
            "price": 16699,
            "edu": 900,
            "after": 15799,
            "mem": "16GB",
            "net": "wifi"
          },
          {
            "cap": "2TB",
            "price": 20099,
            "edu": 900,
            "after": 19199,
            "mem": "16GB",
            "net": "wifi"
          },
          {
            "cap": "2TB · 纳米纹理",
            "price": 20899,
            "edu": 900,
            "after": 19999,
            "mem": "16GB",
            "net": "wifi"
          },
          {
            "cap": "256GB",
            "price": 12499,
            "edu": 900,
            "after": 11599,
            "mem": "12GB",
            "net": "cell"
          },
          {
            "cap": "512GB",
            "price": 14199,
            "edu": 900,
            "after": 13299,
            "mem": "12GB",
            "net": "cell"
          },
          {
            "cap": "1TB",
            "price": 17599,
            "edu": 900,
            "after": 16699,
            "mem": "16GB",
            "net": "cell"
          },
          {
            "cap": "1TB · 纳米纹理",
            "price": 18399,
            "edu": 900,
            "after": 17499,
            "mem": "16GB",
            "net": "cell"
          },
          {
            "cap": "2TB",
            "price": 21799,
            "edu": 900,
            "after": 20899,
            "mem": "16GB",
            "net": "cell"
          },
          {
            "cap": "2TB · 纳米纹理",
            "price": 22599,
            "edu": 900,
            "after": 21699,
            "mem": "16GB",
            "net": "cell"
          }
        ]
      },
      {
        "name": "iPad Pro 13英寸",
        "url": "https://www.apple.com.cn/shop/buy-ipad/ipad-pro",
        "opts": [
          {
            "cap": "256GB",
            "price": 13299,
            "edu": 900,
            "after": 12399,
            "mem": "12GB",
            "net": "wifi"
          },
          {
            "cap": "512GB",
            "price": 14999,
            "edu": 900,
            "after": 14099,
            "mem": "12GB",
            "net": "wifi"
          },
          {
            "cap": "1TB",
            "price": 18399,
            "edu": 900,
            "after": 17499,
            "mem": "16GB",
            "net": "wifi"
          },
          {
            "cap": "1TB · 纳米纹理",
            "price": 19199,
            "edu": 900,
            "after": 18299,
            "mem": "16GB",
            "net": "wifi"
          },
          {
            "cap": "2TB",
            "price": 22599,
            "edu": 900,
            "after": 21699,
            "mem": "16GB",
            "net": "wifi"
          },
          {
            "cap": "2TB · 纳米纹理",
            "price": 23399,
            "edu": 900,
            "after": 22499,
            "mem": "16GB",
            "net": "wifi"
          },
          {
            "cap": "256GB",
            "price": 14999,
            "edu": 900,
            "after": 14099,
            "mem": "12GB",
            "net": "cell"
          },
          {
            "cap": "512GB",
            "price": 16699,
            "edu": 900,
            "after": 15799,
            "mem": "12GB",
            "net": "cell"
          },
          {
            "cap": "1TB",
            "price": 20099,
            "edu": 900,
            "after": 19199,
            "mem": "16GB",
            "net": "cell"
          },
          {
            "cap": "1TB · 纳米纹理",
            "price": 20899,
            "edu": 900,
            "after": 19999,
            "mem": "16GB",
            "net": "cell"
          },
          {
            "cap": "2TB",
            "price": 24299,
            "edu": 900,
            "after": 23399,
            "mem": "16GB",
            "net": "cell"
          },
          {
            "cap": "2TB · 纳米纹理",
            "price": 25099,
            "edu": 900,
            "after": 24199,
            "mem": "16GB",
            "net": "cell"
          }
        ]
      },
      {
        "name": "iPad Air 11英寸",
        "url": "https://www.apple.com.cn/shop/buy-ipad/ipad-air",
        "opts": [
          {
            "cap": "128GB",
            "price": 5999,
            "edu": 400,
            "after": 5599,
            "net": "wifi"
          },
          {
            "cap": "256GB",
            "price": 6499,
            "edu": 400,
            "after": 6099,
            "net": "wifi"
          },
          {
            "cap": "512GB",
            "price": 8199,
            "edu": 400,
            "after": 7799,
            "net": "wifi"
          },
          {
            "cap": "1TB",
            "price": 10699,
            "edu": 400,
            "after": 10299,
            "net": "wifi"
          },
          {
            "cap": "128GB",
            "price": 7299,
            "edu": 400,
            "after": 6899,
            "net": "cell"
          },
          {
            "cap": "256GB",
            "price": 7799,
            "edu": 400,
            "after": 7399,
            "net": "cell"
          },
          {
            "cap": "512GB",
            "price": 9499,
            "edu": 400,
            "after": 9099,
            "net": "cell"
          },
          {
            "cap": "1TB",
            "price": 11999,
            "edu": 400,
            "after": 11599,
            "net": "cell"
          }
        ]
      },
      {
        "name": "iPad Air 13英寸",
        "url": "https://www.apple.com.cn/shop/buy-ipad/ipad-air",
        "opts": [
          {
            "cap": "128GB",
            "price": 7699,
            "edu": 400,
            "after": 7299,
            "net": "wifi"
          },
          {
            "cap": "256GB",
            "price": 8199,
            "edu": 400,
            "after": 7799,
            "net": "wifi"
          },
          {
            "cap": "512GB",
            "price": 9899,
            "edu": 400,
            "after": 9499,
            "net": "wifi"
          },
          {
            "cap": "1TB",
            "price": 12399,
            "edu": 400,
            "after": 11999,
            "net": "wifi"
          },
          {
            "cap": "128GB",
            "price": 8999,
            "edu": 400,
            "after": 8599,
            "net": "cell"
          },
          {
            "cap": "256GB",
            "price": 9499,
            "edu": 400,
            "after": 9099,
            "net": "cell"
          },
          {
            "cap": "512GB",
            "price": 11199,
            "edu": 400,
            "after": 10799,
            "net": "cell"
          },
          {
            "cap": "1TB",
            "price": 13699,
            "edu": 400,
            "after": 13299,
            "net": "cell"
          }
        ]
      },
      {
        "name": "iPad (A16) 11英寸",
        "url": "https://www.apple.com.cn/shop/buy-ipad/ipad",
        "opts": [
          {
            "cap": "128GB",
            "price": 3799,
            "edu": 200,
            "after": 3599,
            "net": "wifi"
          },
          {
            "cap": "256GB",
            "price": 4299,
            "edu": 200,
            "after": 4099,
            "net": "wifi"
          },
          {
            "cap": "512GB",
            "price": 5999,
            "edu": 200,
            "after": 5799,
            "net": "wifi"
          },
          {
            "cap": "128GB",
            "price": 5099,
            "edu": 200,
            "after": 4899,
            "net": "cell"
          },
          {
            "cap": "256GB",
            "price": 5599,
            "edu": 200,
            "after": 5399,
            "net": "cell"
          },
          {
            "cap": "512GB",
            "price": 7299,
            "edu": 200,
            "after": 7099,
            "net": "cell"
          }
        ]
      },
      {
        "name": "iPad mini · A20 Pro",
        "url": "https://www.apple.com.cn/shop/buy-ipad/ipad-mini",
        "opts": [
          {
            "cap": "128GB",
            "price": 5499,
            "edu": 400,
            "after": 5099,
            "net": "wifi"
          },
          {
            "cap": "256GB",
            "price": 6299,
            "edu": 400,
            "after": 5899,
            "net": "wifi"
          },
          {
            "cap": "256GB · 纳米纹理",
            "price": 7099,
            "edu": 400,
            "after": 6699,
            "net": "wifi"
          },
          {
            "cap": "512GB",
            "price": 7999,
            "edu": 800,
            "after": 7199,
            "net": "wifi"
          },
          {
            "cap": "512GB · 纳米纹理",
            "price": 8799,
            "edu": 800,
            "after": 7999,
            "net": "wifi"
          },
          {
            "cap": "128GB",
            "price": 6799,
            "edu": 400,
            "after": 6399,
            "net": "cell"
          },
          {
            "cap": "256GB",
            "price": 7599,
            "edu": 400,
            "after": 7199,
            "net": "cell"
          },
          {
            "cap": "256GB · 纳米纹理",
            "price": 8399,
            "edu": 800,
            "after": 7599,
            "net": "cell"
          },
          {
            "cap": "512GB",
            "price": 9299,
            "edu": 800,
            "after": 8499,
            "net": "cell"
          },
          {
            "cap": "512GB · 纳米纹理",
            "price": 10099,
            "edu": 800,
            "after": 9299,
            "net": "cell"
          }
        ]
      },
      {
        "name": "iPad mini · A17 Pro",
        "url": "https://www.apple.com.cn/shop/buy-ipad/ipad-mini",
        "opts": [
          {
            "cap": "128GB",
            "price": 4799,
            "edu": 400,
            "after": 4399,
            "net": "wifi"
          },
          {
            "cap": "256GB",
            "price": 5299,
            "edu": 400,
            "after": 4899,
            "net": "wifi"
          },
          {
            "cap": "512GB",
            "price": 6999,
            "edu": 400,
            "after": 6599,
            "net": "wifi"
          },
          {
            "cap": "128GB",
            "price": 6099,
            "edu": 400,
            "after": 5699,
            "net": "cell"
          },
          {
            "cap": "256GB",
            "price": 6599,
            "edu": 400,
            "after": 6199,
            "net": "cell"
          },
          {
            "cap": "512GB",
            "price": 8299,
            "edu": 400,
            "after": 7899,
            "net": "cell"
          }
        ]
      }
    ],
    packs: [
      {
        "id": "pd1", "name": "iPad 套餐一 · 两件套", "total": 398, "price": 298, "note": "备注：全系列",
        "items": [
          { "n": "全品牌保护壳", "retail": 199, "rec": 149 },
          { "n": "全品牌屏幕膜", "retail": 199, "rec": 149 }
        ]
      },
      {
        "id": "pd2", "name": "iPad 套餐二 · 三件套", "total": 697, "price": 497, "note": "备注：全系列",
        "items": [
          { "n": "全品牌保护壳", "retail": 199, "rec": 149 },
          { "n": "全品牌屏幕膜", "retail": 199, "rec": 149 },
          { "n": "全品牌触控笔", "retail": 299, "rec": 199 }
        ]
      }
    ]
  },
  {
    id: "watch",
    name: "Watch",
    site: "https://www.apple.com.cn/shop/buy-watch",
    devices: [
      {
        "name": "Apple Watch Series 12 · 42毫米铝金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch",
        "opts": [
          {
            "cap": "42毫米 运动型",
            "price": 2999,
            "edu": 300,
            "after": 2699,
            "net": "wifi"
          },
          {
            "cap": "42毫米 米兰尼斯",
            "price": 3399,
            "edu": 300,
            "after": 3099,
            "net": "wifi"
          },
          {
            "cap": "42毫米 运动型",
            "price": 3799,
            "edu": 400,
            "after": 3399,
            "net": "cell"
          },
          {
            "cap": "42毫米 米兰尼斯",
            "price": 4199,
            "edu": 400,
            "after": 3799,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch Series 12 · 46毫米铝金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch",
        "opts": [
          {
            "cap": "46毫米 运动型",
            "price": 3399,
            "edu": 300,
            "after": 3099,
            "net": "wifi"
          },
          {
            "cap": "46毫米 米兰尼斯",
            "price": 3799,
            "edu": 300,
            "after": 3499,
            "net": "wifi"
          },
          {
            "cap": "46毫米 运动型",
            "price": 4199,
            "edu": 400,
            "after": 3799,
            "net": "cell"
          },
          {
            "cap": "46毫米 米兰尼斯",
            "price": 4599,
            "edu": 400,
            "after": 4199,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch Series 12 · 42毫米钛金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch",
        "opts": [
          {
            "cap": "42毫米 运动型",
            "price": 5799,
            "edu": 600,
            "after": 5199,
            "net": "cell"
          },
          {
            "cap": "42毫米 米兰尼斯",
            "price": 6199,
            "edu": 600,
            "after": 5599,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch Series 12 · 46毫米钛金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch",
        "opts": [
          {
            "cap": "46毫米 运动型",
            "price": 6199,
            "edu": 600,
            "after": 5599,
            "net": "cell"
          },
          {
            "cap": "46毫米 米兰尼斯",
            "price": 6599,
            "edu": 600,
            "after": 5999,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch Series 12 · 42毫米陶瓷",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch",
        "opts": [
          {
            "cap": "42毫米 运动型",
            "price": 7499,
            "edu": 800,
            "after": 6699,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch Series 12 · 46毫米陶瓷",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch",
        "opts": [
          {
            "cap": "46毫米 运动型",
            "price": 7899,
            "edu": 800,
            "after": 7099,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch Ultra 4 · 49毫米钛金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch-ultra",
        "opts": [
          {
            "cap": "49毫米 野径回环式",
            "price": 6499,
            "edu": 700,
            "after": 5799,
            "net": "cell"
          },
          {
            "cap": "49毫米 米兰尼斯",
            "price": 7499,
            "edu": 700,
            "after": 6799,
            "net": "cell"
          },
          {
            "cap": "49毫米 海洋",
            "price": 6499,
            "edu": 700,
            "after": 5799,
            "net": "cell"
          },
          {
            "cap": "49毫米 高山回环式",
            "price": 6499,
            "edu": 700,
            "after": 5799,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch SE 3 · 40毫米铝金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch-se",
        "opts": [
          {
            "cap": "40毫米 运动型",
            "price": 1999,
            "edu": 200,
            "after": 1799,
            "net": "wifi"
          },
          {
            "cap": "40毫米 运动型",
            "price": 2399,
            "edu": 200,
            "after": 2199,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch SE 3 · 44毫米铝金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch-se",
        "opts": [
          {
            "cap": "44毫米 运动型",
            "price": 2199,
            "edu": 200,
            "after": 1999,
            "net": "wifi"
          },
          {
            "cap": "44毫米 运动型",
            "price": 2599,
            "edu": 200,
            "after": 2399,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch Hermès Series 12 · 42毫米钛金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch-hermes",
        "opts": [
          {
            "cap": "钛金属 · Hermès 表带",
            "price": 11899,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch Hermès Series 12 · 46毫米钛金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch-hermes",
        "opts": [
          {
            "cap": "钛金属 · Hermès 表带",
            "price": 12299,
            "net": "cell"
          }
        ]
      },
      {
        "name": "Apple Watch Hermès Ultra 4 · 49毫米钛金属",
        "url": "https://www.apple.com.cn/shop/buy-watch/apple-watch-hermes-ultra",
        "opts": [
          {
            "cap": "钛金属 · Hermès 表带",
            "price": 12699,
            "net": "cell"
          }
        ]
      }
    ],
    packs: [
      {
        "id": "wt1", "name": "Apple Watch 套餐一 · 两件套", "total": 298, "price": 198, "note": "备注：全系列",
        "items": [
          { "n": "全品牌表带", "retail": 149, "rec": 99 },
          { "n": "全品牌屏幕膜", "retail": 149, "rec": 99 }
        ]
      }
    ]
  },
  {
    id: "mac",
    name: "Mac",
    site: "https://www.apple.com.cn/shop/buy-mac",
    devices: [
      {
        "name": "MacBook Neo",
        "url": "https://www.apple.com.cn/shop/buy-mac/macbook-neo",
        "opts": [
          {
            "cap": "8GB · 256GB",
            "price": 5499,
            "mem": "8GB",
            "edu": 400,
            "after": 5099
          },
          {
            "cap": "8GB · 512GB",
            "price": 6299,
            "mem": "8GB",
            "edu": 400,
            "after": 5899
          }
        ]
      },
      {
        "name": "MacBook Air 13英寸 · M5",
        "url": "https://www.apple.com.cn/shop/buy-mac/macbook-air",
        "opts": [
          {
            "cap": "16GB · 512GB",
            "price": 9999,
            "mem": "16GB",
            "edu": 750,
            "after": 9249
          },
          {
            "cap": "16GB · 1TB",
            "price": 12249,
            "mem": "16GB",
            "edu": 750,
            "after": 11499
          },
          {
            "cap": "24GB · 1TB",
            "price": 13749,
            "mem": "24GB",
            "edu": 750,
            "after": 12999
          }
        ]
      },
      {
        "name": "MacBook Air 15英寸 · M5",
        "url": "https://www.apple.com.cn/shop/buy-mac/macbook-air",
        "opts": [
          {
            "cap": "16GB · 512GB",
            "price": 11999,
            "mem": "16GB",
            "edu": 750,
            "after": 11249
          },
          {
            "cap": "16GB · 1TB",
            "price": 14249,
            "mem": "16GB",
            "edu": 750,
            "after": 13499
          },
          {
            "cap": "24GB · 1TB",
            "price": 15749,
            "mem": "24GB",
            "edu": 750,
            "after": 14999
          }
        ]
      },
      {
        "name": "MacBook Pro 14英寸 · M6",
        "url": "https://www.apple.com.cn/shop/buy-mac/macbook-pro",
        "opts": [
          {
            "cap": "16GB · 1TB",
            "price": 15999,
            "mem": "16GB",
            "edu": 800,
            "after": 15199
          },
          {
            "cap": "24GB · 1TB",
            "price": 17499,
            "mem": "24GB",
            "edu": 800,
            "after": 16699
          },
          {
            "cap": "32GB · 1TB",
            "price": 18999,
            "mem": "32GB",
            "edu": 800,
            "after": 18199
          },
          {
            "cap": "16GB · 2TB",
            "price": 19749,
            "mem": "16GB",
            "edu": 800,
            "after": 18949
          },
          {
            "cap": "16GB · 4TB",
            "price": 27249,
            "mem": "16GB",
            "edu": 800,
            "after": 26449
          },
          {
            "cap": "24GB · 2TB",
            "price": 21249,
            "mem": "24GB",
            "edu": 800,
            "after": 20449
          },
          {
            "cap": "24GB · 4TB",
            "price": 28749,
            "mem": "24GB",
            "edu": 800,
            "after": 27949
          },
          {
            "cap": "32GB · 2TB",
            "price": 22749,
            "mem": "32GB",
            "edu": 800,
            "after": 21949
          },
          {
            "cap": "32GB · 4TB",
            "price": 30249,
            "mem": "32GB",
            "edu": 800,
            "after": 29449
          }
        ]
      },
      {
        "name": "MacBook Pro 14英寸 · M5 (2025款)",
        "url": "https://www.apple.com.cn/shop/buy-mac/macbook-pro",
        "opts": [
          {
            "cap": "16GB · 1TB",
            "price": 15999,
            "mem": "16GB",
            "edu": 800,
            "after": 15199
          },
          {
            "cap": "24GB · 1TB",
            "price": 17499,
            "mem": "24GB",
            "edu": 800,
            "after": 16699
          },
          {
            "cap": "32GB · 1TB",
            "price": 18999,
            "mem": "32GB",
            "edu": 800,
            "after": 18199
          }
        ]
      },
      {
        "name": "MacBook Pro 14英寸 · M5 Pro/Max",
        "url": "https://www.apple.com.cn/shop/buy-mac/macbook-pro",
        "opts": [
          {
            "cap": "24GB · 1TB",
            "price": 19999,
            "mem": "24GB",
            "edu": 1200,
            "after": 18799
          },
          {
            "cap": "24GB · 2TB",
            "price": 23749,
            "mem": "24GB",
            "edu": 1575,
            "after": 22174
          },
          {
            "cap": "36GB · 2TB",
            "price": 33999,
            "mem": "36GB",
            "edu": 2500,
            "after": 31499
          }
        ]
      },
      {
        "name": "MacBook Pro 16英寸 · M5 Pro/Max",
        "url": "https://www.apple.com.cn/shop/buy-mac/macbook-pro",
        "opts": [
          {
            "cap": "24GB · 1TB",
            "price": 24999,
            "mem": "24GB",
            "edu": 1600,
            "after": 23399
          },
          {
            "cap": "48GB · 1TB",
            "price": 29499,
            "mem": "48GB",
            "edu": 1600,
            "after": 27899
          },
          {
            "cap": "36GB · 2TB",
            "price": 35999,
            "mem": "36GB",
            "edu": 2500,
            "after": 33499
          },
          {
            "cap": "48GB · 2TB",
            "price": 40999,
            "mem": "48GB",
            "edu": 2500,
            "after": 38499
          }
        ]
      },
      {
        "name": "MacBook Pro PROLED XDR 显示屏",
        "url": "https://www.apple.com.cn/shop/buy-mac/macbook-pro-proled-xdr",
        "opts": [
          {
            "cap": "24GB · 1TB",
            "price": 22999,
            "mem": "24GB",
            "edu": 1200,
            "after": 21799
          },
          {
            "cap": "48GB · 1TB",
            "price": 29499,
            "mem": "48GB",
            "edu": 1200,
            "after": 28299
          },
          {
            "cap": "36GB · 2TB",
            "price": 36999,
            "mem": "36GB",
            "edu": 2500,
            "after": 34499
          },
          {
            "cap": "48GB · 2TB",
            "price": 43999,
            "mem": "48GB",
            "edu": 2500,
            "after": 41499
          }
        ]
      },
      {
        "name": "iMac · M6",
        "url": "https://www.apple.com.cn/shop/buy-mac/imac",
        "opts": [
          {
            "cap": "16GB · 256GB",
            "price": 12499,
            "mem": "16GB",
            "edu": 400,
            "after": 12099
          },
          {
            "cap": "16GB · 512GB",
            "price": 15499,
            "mem": "16GB",
            "edu": 800,
            "after": 14699
          },
          {
            "cap": "24GB · 512GB",
            "price": 16999,
            "mem": "24GB",
            "edu": 800,
            "after": 16199
          },
          {
            "cap": "24GB · 256GB",
            "price": 15499,
            "mem": "24GB",
            "edu": 800,
            "after": 14699
          },
          {
            "cap": "32GB · 256GB",
            "price": 16999,
            "mem": "32GB",
            "edu": 950,
            "after": 16049
          },
          {
            "cap": "32GB · 512GB",
            "price": 18499,
            "mem": "32GB",
            "edu": 950,
            "after": 17549
          },
          {
            "cap": "16GB · 1TB",
            "price": 17749,
            "mem": "16GB",
            "edu": 1025,
            "after": 16724
          },
          {
            "cap": "24GB · 1TB",
            "price": 19249,
            "mem": "24GB",
            "edu": 1025,
            "after": 18224
          },
          {
            "cap": "32GB · 1TB",
            "price": 20749,
            "mem": "32GB",
            "edu": 1175,
            "after": 19574
          }
        ]
      },
      {
        "name": "Mac mini",
        "url": "https://www.apple.com.cn/shop/buy-mac/mac-mini",
        "opts": [
          {
            "cap": "16GB · 256GB",
            "price": 6999,
            "mem": "16GB",
            "edu": 800,
            "after": 6199
          },
          {
            "cap": "16GB · 512GB",
            "price": 8499,
            "mem": "16GB",
            "edu": 800,
            "after": 7699
          },
          {
            "cap": "24GB · 512GB",
            "price": 9999,
            "mem": "24GB",
            "edu": 800,
            "after": 9199
          },
          {
            "cap": "32GB · 1TB",
            "price": 13749,
            "mem": "32GB",
            "edu": 1175,
            "after": 12574
          },
          {
            "cap": "64GB · 1TB",
            "price": 24249,
            "mem": "64GB",
            "edu": 1925,
            "after": 22324
          }
        ]
      },
      {
        "name": "Mac Studio",
        "url": "https://www.apple.com.cn/shop/buy-mac/mac-studio",
        "opts": [
          {
            "cap": "16GB · 512GB",
            "price": 19999,
            "mem": "16GB",
            "edu": 1600,
            "after": 18399
          },
          {
            "cap": "96GB · 1TB",
            "price": 46999,
            "mem": "96GB",
            "edu": 3400,
            "after": 43599
          },
          {
            "cap": "36GB · 512GB",
            "price": 19999,
            "mem": "36GB",
            "edu": 1600,
            "after": 18399
          }
        ]
      },
      {
        "name": "Studio Display",
        "url": "https://www.apple.com.cn/shop/buy-mac/studio-display",
        "opts": [
          {
            "cap": "可调倾斜度的支架",
            "price": 11999,
            "edu": 750,
            "after": 11249
          },
          {
            "cap": "VESA支架转换器",
            "price": 11999,
            "edu": 750,
            "after": 11249
          },
          {
            "cap": "纳米纹理 · 可调倾斜度的支架",
            "price": 14499,
            "edu": 760,
            "after": 13739
          },
          {
            "cap": "纳米纹理 · VESA支架转换器",
            "price": 14499,
            "edu": 760,
            "after": 13739
          },
          {
            "cap": "可调倾斜度及高度的支架",
            "price": 14999,
            "edu": 750,
            "after": 14249
          }
        ]
      },
      {
        "name": "Studio Display XDR",
        "url": "https://www.apple.com.cn/shop/buy-mac/studio-display-xdr",
        "opts": [
          {
            "cap": "VESA支架转换器",
            "price": 21999,
            "edu": 760,
            "after": 21239
          },
          {
            "cap": "纳米纹理 · VESA支架转换器",
            "price": 24499,
            "edu": 770,
            "after": 23729
          },
          {
            "cap": "可调倾斜度及高度的支架",
            "price": 24999,
            "edu": 760,
            "after": 24239
          },
          {
            "cap": "纳米纹理 · 可调倾斜度及高度的支架",
            "price": 27499,
            "edu": 770,
            "after": 26729
          }
        ]
      }
    ],
    packs: [
      {
        "id": "mc1", "name": "Mac 套餐一 · 三件套", "total": 747, "price": 497, "note": "备注：全系列",
        "items": [
          { "n": "全品牌电脑包", "retail": 299, "rec": 199 },
          { "n": "全品牌5合1屏幕膜", "retail": 299, "rec": 199 },
          { "n": "全品牌键盘膜", "retail": 149, "rec": 99 }
        ]
      },
      {
        "id": "mc2", "name": "Mac 套餐二 · 五件套", "total": 1195, "price": 795, "note": "备注：全系列",
        "items": [
          { "n": "全品牌电脑包", "retail": 299, "rec": 199 },
          { "n": "全品牌拓展坞", "retail": 299, "rec": 199 },
          { "n": "全品牌鼠标", "retail": 149, "rec": 99 },
          { "n": "全品牌5合1屏幕膜", "retail": 299, "rec": 199 },
          { "n": "全品牌键盘膜", "retail": 149, "rec": 99 }
        ]
      }
    ]
  }
];

/* DG 优惠规则：按官网价直减固定金额，与教育优惠互斥（2027-01-01 更新） */
var DG_DATE = '2027-01-01';
var DG_RULES = [
  { cat:'iphone', match:/^iPhone 18 Pro( Max)? ·/,              off:600  },
  { cat:'iphone', match:/^iPhone Air ·/,                        off:2800 },
  { cat:'iphone', match:/^iPhone 17 ·/,                         off:800  },
  { cat:'mac',    match:/^MacBook Air (13|15)英寸 · M5$/,       off:1150 },
  { cat:'watch',  match:/^Apple Watch Series 12 ·/,             off:350  }
];

/* 自动生成设备与容量选项的稳定 id，并写入 DG 优惠额，便于本地保存选择 */
APPLE_CATS.forEach(function(c){
  c.devices.forEach(function(d,i){
    d.id = c.id + '_d' + i;
    var dg = 0;
    DG_RULES.forEach(function(r){
      if(r.cat === c.id && r.match.test(d.name)) dg = Math.max(dg, r.off);
    });
    d.opts.forEach(function(o,j){
      o.id = d.id + '_o' + j;
      if(dg) o.dg = dg;
    });
  });
});
