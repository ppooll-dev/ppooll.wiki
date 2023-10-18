/*
* @Author: Joe Steccato
* @Date:   2023-10-18 15:45:50
* @Last Modified by:   Joe Steccato
* @Last Modified time: 2023-10-18 16:30:21
*/
var fs = require('fs');
var os = require('os');
var path = require('path');

// Make sure paths are set correctly here!!
var ppooll_path = path.join(os.homedir(),"/Documents/Max 8/Packages/ppooll")
var objectJSON = path.join(ppooll_path, "/help/programming_support/ll_objects_overview.json")
var actJSON = path.join(ppooll_path, "/misc/act_overview.json")

function jsonToMarkdown(filePath) {
	var data = fs.readFileSync(filePath, 'utf8'); // Read file synchronously
	var jsonData = JSON.parse(data);  // Parse the JSON data
    var markdownString = 'a list of ppooll-specific abstractions and externals (created from _objects_overview.maxpat)';

    // Header for the table
    markdownString += '\n\n'

    for (var header in jsonData) {
        if (jsonData.hasOwnProperty(header)) {
            markdownString += '## ' + header + '\n\n';
            markdownString += '| Name            | Description |\n';
            markdownString += '|-----------------|-------------|\n';
            
            for (var i = 0; i < jsonData[header].length; i++) {
                var item = jsonData[header][i];
                markdownString += '| ' + item.name + ' | ' + item.desc + ' |\n';
            }

            markdownString += '\n';
        }
    }

    return markdownString;
}

function jsonToMarkdownActsTable(filePath) {
	var data = fs.readFileSync(filePath, 'utf8'); // Read file synchronously
	data = JSON.parse(data);  // Parse the JSON data

    var markdownString = 'a list of ppooll acts (.maxpat files designed for usage in ppooll) (created from _act_overview.maxpat)';

    // Header for the table
    markdownString += '\n\n'
    markdownString += '| Name      | Description                               | Author        | Tags                                  |\n';
    markdownString += '|-----------|-------------------------------------------|---------------|---------------------------------------|\n';

    for (var actName in data.acts) {
        if (data.acts.hasOwnProperty(actName)) {
            var act = data.acts[actName];

            var authorNames = [];
            if (Array.isArray(act.authors)) {
                for (var i = 0; i < act.authors.length; i++) {
                    var authorId = act.authors[i].toString();
                    if (data.authors.hasOwnProperty(authorId)) {
                        authorNames.push(data.authors[authorId][0]);
                    }
                }
            } else {
                if (data.authors.hasOwnProperty(act.authors.toString())) {
                    authorNames.push(data.authors[act.authors.toString()][0]);
                }
            }

            var tagNames = [];
            if (Array.isArray(act.tags)) {
                for (var j = 0; j < act.tags.length; j++) {
                    var tagId = act.tags[j].toString();
                    if (data.tags.hasOwnProperty(tagId)) {
                        tagNames.push(data.tags[tagId]);
                    }
                }
            } else {
                if (act.tags && data.tags.hasOwnProperty(act.tags.toString())) {
                    tagNames.push(data.tags[act.tags.toString()]);
                }
            }

            markdownString += '| ' + actName + ' | ' + act.description + ' | ' + authorNames.join(', ') + ' | ' + tagNames.join(', ') + ' |\n';
        }
    }

    return markdownString;
}


var objectMD = jsonToMarkdown(objectJSON);
fs.writeFileSync("_object_overview.md", objectMD)

var actMD = jsonToMarkdownActsTable(actJSON);
fs.writeFileSync("_act_overview.md", actMD)