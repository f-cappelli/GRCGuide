# convert json file to csv
def json_to_csv(json_file_path, csv_file_path):
    import csv
    import json

    # open the json file and read the data
    with open(json_file_path, 'r') as json_file:
        data = json.load(json_file)

    # get the fieldnames from the first item in the data
    fieldnames = list(data.values())[0].keys()

    # open the csv file and write the data
    with open(csv_file_path, 'w', newline='') as csv_file:
        csv_writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
        csv_writer.writeheader()
        for key, value in data.items():
            row = {field: value[field] for field in fieldnames}
            row[fieldnames[0]] = key  # add the key as the first column
            csv_writer.writerow(row)

def main():
    import argparse

    # create the argument parser
    parser = argparse.ArgumentParser(description='Convert JSON to CSV')
    parser.add_argument('json_file_path', type=str, help='Path to the input JSON file')
    parser.add_argument('csv_file_path', type=str, help='Path to the output CSV file')

    # parse the arguments
    args = parser.parse_args()

    # convert the json file to csv
    json_to_csv(args.json_file_path, args.csv_file_path)

if __name__ == '__main__':
    main()